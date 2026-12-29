package uz.hadija.app;

import android.os.Bundle;
import android.webkit.WebSettings;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    /* ширину страницы на планшете задаёт view.js, для этого WebView должен читать viewport */
    @Override
    public void onCreate(Bundle b) {
        super.onCreate(b);
        WebSettings s = getBridge().getWebView().getSettings();
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
    }
}
