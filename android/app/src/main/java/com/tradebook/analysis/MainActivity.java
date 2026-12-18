package com.tradebook.analysis;

import android.Manifest;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.SslErrorHandler;
import android.net.http.SslError;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends Activity {
    private static final String START_URL = "https://tradebook-collab.github.io/Trade-Book-Analysis/";
    private static final String TRUSTED_HOST = "tradebook-collab.github.io";
    private static final int STORAGE_PERMISSION_REQUEST = 4102;
    private WebView webView;
    private ProgressBar progressBar;
    private TextView errorPanel;
    private final ExecutorService fileExecutor = Executors.newSingleThreadExecutor();
    private byte[] pendingPdfBytes;
    private String pendingPdfName;

    @Override protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.rgb(4,16,15));
        getWindow().setNavigationBarColor(Color.rgb(2,11,12));
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.rgb(4,16,15));
        progressBar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progressBar.setMax(100);
        progressBar.setProgressTintList(android.content.res.ColorStateList.valueOf(Color.rgb(45,229,138)));
        root.addView(progressBar, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(3)));
        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(4,16,15));
        root.addView(webView, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        errorPanel = new TextView(this);
        errorPanel.setTextColor(Color.WHITE);
        errorPanel.setTextSize(14);
        errorPanel.setGravity(Gravity.CENTER);
        errorPanel.setPadding(dp(24),dp(18),dp(24),dp(18));
        errorPanel.setText("Could not load Trade Book Analysis. Check your internet connection and reopen the app.");
        errorPanel.setVisibility(View.GONE);
        root.addView(errorPanel, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        setContentView(root);
        configureWebView();
        if (savedInstanceState != null) {
            Bundle state = savedInstanceState.getBundle("webview_state");
            if (state != null && webView.restoreState(state) != null) return;
        }
        webView.loadUrl(START_URL);
    }

    private void configureWebView() {
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) settings.setSafeBrowsingEnabled(true);
        CookieManager cookies = CookieManager.getInstance();
        cookies.setAcceptCookie(true);
        cookies.setAcceptThirdPartyCookies(webView, false);
        webView.addJavascriptInterface(new NativePdfBridge(), "TradeBookNativeDownloads");
        webView.setWebChromeClient(new WebChromeClient() {
            @Override public void onProgressChanged(WebView view, int progress) {
                progressBar.setProgress(progress);
                progressBar.setVisibility(progress >= 100 ? View.GONE : View.VISIBLE);
            }
        });
        webView.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return routeNavigation(request.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return routeNavigation(Uri.parse(url));
            }
            @Override public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                if (isTrustedUrl(Uri.parse(url))) {
                    errorPanel.setVisibility(View.GONE);
                    installBlobDownloadHook();
                }
            }
            @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                super.onReceivedError(view, request, error);
                if (request.isForMainFrame()) errorPanel.setVisibility(View.VISIBLE);
            }
            @Override public void onReceivedSslError(WebView view, SslErrorHandler handler, SslError error) {
                handler.cancel();
                errorPanel.setVisibility(View.VISIBLE);
            }
        });
        webView.setDownloadListener((url, userAgent, contentDisposition, mimeType, contentLength) -> {
            try {
                Uri uri = Uri.parse(url);
                if ("https".equalsIgnoreCase(uri.getScheme())) startActivity(new Intent(Intent.ACTION_VIEW, uri));
            } catch (Exception ignored) {
                Toast.makeText(this, "This download could not be opened.", Toast.LENGTH_LONG).show();
            }
        });
    }

    private boolean routeNavigation(Uri uri) {
        if (uri == null) return true;
        if (isTrustedUrl(uri)) return false;
        String scheme = uri.getScheme();
        if ("https".equalsIgnoreCase(scheme) || "http".equalsIgnoreCase(scheme)) {
            try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); }
            catch (Exception ignored) { Toast.makeText(this, "No browser is available for this link.", Toast.LENGTH_SHORT).show(); }
        }
        return true;
    }

    private boolean isTrustedUrl(Uri uri) {
        return uri != null && "https".equalsIgnoreCase(uri.getScheme())
                && TRUSTED_HOST.equalsIgnoreCase(uri.getHost());
    }

    private void installBlobDownloadHook() {
        String script = "(function(){"
                + "if(window.__tradeBookNativeDownloadHook)return;window.__tradeBookNativeDownloadHook=true;"
                + "document.addEventListener('click',function(e){"
                + "var a=e.target&&e.target.closest?e.target.closest('a[download]'):null;if(!a)return;"
                + "var url=a.href||'';if(url.indexOf('blob:')!==0)return;"
                + "e.preventDefault();e.stopImmediatePropagation();"
                + "var name=a.getAttribute('download')||'Trade-Book-Analysis.pdf';"
                + "fetch(url).then(function(r){if(!r.ok)throw new Error('PDF read failed');return r.blob();})"
                + ".then(function(blob){var reader=new FileReader();"
                + "reader.onload=function(){window.TradeBookNativeDownloads.saveDataUrl(String(reader.result),name);};"
                + "reader.onerror=function(){alert('Could not prepare the PDF for download.');};reader.readAsDataURL(blob);})"
                + ".catch(function(){alert('Could not download the PDF. Please retry.');});"
                + "},true);})();";
        webView.evaluateJavascript(script, null);
    }

    private class NativePdfBridge {
        @android.webkit.JavascriptInterface
        public void saveDataUrl(String dataUrl, String suggestedName) {
            int separator = dataUrl == null ? -1 : dataUrl.indexOf(',');
            String dataHeader = separator > 0 ? dataUrl.substring(0, separator).toLowerCase(java.util.Locale.ROOT) : "";
            if (separator < 0 || !dataHeader.startsWith("data:application/pdf") || !dataHeader.contains(";base64")) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "The PDF data was invalid.", Toast.LENGTH_LONG).show());
                return;
            }
            try {
                byte[] bytes = android.util.Base64.decode(dataUrl.substring(separator + 1), android.util.Base64.DEFAULT);
                String name = safePdfName(suggestedName);
                fileExecutor.execute(() -> savePdf(bytes, name));
            } catch (Exception error) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "Could not prepare the PDF file.", Toast.LENGTH_LONG).show());
            }
        }
    }

    private String safePdfName(String value) {
        String name = value == null ? "Trade-Book-Analysis.pdf" : value.trim();
        name = name.replaceAll("[^A-Za-z0-9._-]", "-");
        if (name.isEmpty()) name = "Trade-Book-Analysis.pdf";
        if (!name.toLowerCase().endsWith(".pdf")) name += ".pdf";
        return name;
    }

    private void savePdf(byte[] bytes, String name) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentValues values = new ContentValues();
                values.put(MediaStore.Downloads.DISPLAY_NAME, name);
                values.put(MediaStore.Downloads.MIME_TYPE, "application/pdf");
                values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/TradeBook Analysis");
                values.put(MediaStore.Downloads.IS_PENDING, 1);
                Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri == null) throw new IllegalStateException("Could not create download entry.");
                try (OutputStream output = getContentResolver().openOutputStream(uri)) {
                    if (output == null) throw new IllegalStateException("Could not open download entry.");
                    output.write(bytes);
                    output.flush();
                }
                ContentValues ready = new ContentValues();
                ready.put(MediaStore.Downloads.IS_PENDING, 0);
                getContentResolver().update(uri, ready, null, null);
            } else {
                if (checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
                    pendingPdfBytes = bytes;
                    pendingPdfName = name;
                    runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE}, STORAGE_PERMISSION_REQUEST));
                    return;
                }
                File directory = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), "TradeBook Analysis");
                if (!directory.exists() && !directory.mkdirs()) throw new IllegalStateException("Could not create the Downloads folder.");
                File file = new File(directory, name);
                try (FileOutputStream output = new FileOutputStream(file)) {
                    output.write(bytes);
                    output.flush();
                }
            }
            runOnUiThread(() -> Toast.makeText(MainActivity.this,
                    "PDF saved in Downloads / TradeBook Analysis: " + name, Toast.LENGTH_LONG).show());
        } catch (Exception error) {
            runOnUiThread(() -> Toast.makeText(MainActivity.this,
                    "PDF download failed: " + error.getMessage(), Toast.LENGTH_LONG).show());
        }
    }

    @Override public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == STORAGE_PERMISSION_REQUEST) {
            byte[] bytes = pendingPdfBytes;
            String name = pendingPdfName;
            pendingPdfBytes = null;
            pendingPdfName = null;
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED && bytes != null && name != null) {
                fileExecutor.execute(() -> savePdf(bytes, name));
            } else {
                Toast.makeText(this, "Storage permission was not granted. The PDF was not saved.", Toast.LENGTH_LONG).show();
            }
        }
    }

    private int dp(int value) { return Math.round(value * getResources().getDisplayMetrics().density); }

    @Override protected void onSaveInstanceState(Bundle outState) {
        Bundle webState = new Bundle();
        if (webView != null) webView.saveState(webState);
        outState.putBundle("webview_state", webState);
        super.onSaveInstanceState(outState);
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }

    @Override protected void onDestroy() {
        if (webView != null) {
            webView.stopLoading();
            webView.loadUrl("about:blank");
            webView.destroy();
        }
        fileExecutor.shutdown();
        super.onDestroy();
    }
}
