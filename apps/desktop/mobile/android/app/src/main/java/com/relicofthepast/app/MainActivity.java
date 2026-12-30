package com.relicofthepast.app;

import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.os.Build;
import android.os.Bundle;
import android.view.Display;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebView;

import androidx.activity.BackEventCompat;
import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private static final String FOCUSED_FIELD_BOTTOM = "(function(){var f=document.activeElement;"
        + "return f?f.getBoundingClientRect().bottom+16:0;})()";

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(ProgramFilesPlugin.class);
        registerPlugin(SecretStorePlugin.class);
        registerPlugin(HomeSocketPlugin.class);
        super.onCreate(savedInstanceState);

        // Players use a controller and may never tap the screen, so the WebView must
        // not gate audio behind a user gesture or the AudioContext stays suspended.
        final WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView != null) {
            webView.getSettings().setMediaPlaybackRequiresUserGesture(false);
            // Black, not the default grey, behind the WebView (cutout, transient bars).
            webView.setBackgroundColor(Color.BLACK);
            ((View) webView.getParent()).setBackgroundColor(Color.BLACK);
        }

        // Window black and system bars transparent, so the cutout and bar regions
        // read as pure black instead of system grey.
        getWindow().setBackgroundDrawable(new ColorDrawable(Color.BLACK));
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);

        // Controller players may never touch the screen, so it must not time out.
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // Edge-to-edge + immersive: draw under the bars and into the cutout. The game
        // stays letterboxed, so nothing important lands under the camera notch.
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        // Consume all insets so the WebView fills the screen including the cutout;
        // otherwise the content sits off-center next to the notch. Consuming zeroes
        // env(safe-area-inset-*), so the cutout insets go to the web as --sai-* first.
        ViewCompat.setOnApplyWindowInsetsListener(getWindow().getDecorView(), (v, insets) -> {
            injectSafeAreaInsets(insets);
            keepFieldAboveKeyboard(insets);
            return WindowInsetsCompat.CONSUMED;
        });
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R
                ? WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
                : WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        applyImmersive();
        preferSixtyHertz();

        // Route Back per predictive-back swipe edge as the brock:back event (Brock hands it to
        // device.onBackButton); the JS chrome decides (left =
        // home/close, right = options menu). Added after super.onCreate so it sits
        // above Capacitor's own callback (the dispatcher is LIFO).
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            private String edge = "right"; // button-press / non-gesture default

            @Override
            public void handleOnBackStarted(@NonNull BackEventCompat event) {
                edge = event.getSwipeEdge() == BackEventCompat.EDGE_LEFT ? "left" : "right";
            }

            @Override
            public void handleOnBackPressed() {
                emitBack(edge);
                edge = "right";
            }
        });
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        // Re-hide the bars after a swipe reveal or a return from the background, and
        // re-dispatch insets so the web gets the cutout sizes once its DOM is ready.
        if (hasFocus) {
            applyImmersive();
            ViewCompat.requestApplyInsets(getWindow().getDecorView());
        }
    }

    // Cutout insets as CSS px custom properties on <html> (--sai-top/right/bottom/left),
    // since consuming insets for full-bleed zeroes env(safe-area-inset-*).
    private void injectSafeAreaInsets(WindowInsetsCompat insets) {
        if (getBridge() == null) return;
        final WebView webView = getBridge().getWebView();
        if (webView == null) return;
        final Insets cut = insets.getInsets(WindowInsetsCompat.Type.displayCutout());
        float d = getResources().getDisplayMetrics().density;
        if (d <= 0) d = 1;
        final String js = "(function(){var s=document.documentElement.style;"
            + "s.setProperty('--sai-left','" + (cut.left / d) + "px');"
            + "s.setProperty('--sai-top','" + (cut.top / d) + "px');"
            + "s.setProperty('--sai-right','" + (cut.right / d) + "px');"
            + "s.setProperty('--sai-bottom','" + (cut.bottom / d) + "px');"
            + "window.dispatchEvent(new Event('rotpinsets'));})();";
        webView.evaluateJavascript(js, null);
    }

    // The page keeps its size when the keyboard opens and slides up instead: in landscape the
    // keyboard leaves too little height for the page header and the field together.
    private void keepFieldAboveKeyboard(WindowInsetsCompat insets) {
        final WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView == null) return;
        final int keyboard = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom;
        if (keyboard == 0) {
            webView.setTranslationY(0);
            return;
        }
        final float density = getResources().getDisplayMetrics().density;
        webView.evaluateJavascript(FOCUSED_FIELD_BOTTOM, (bottom) ->
            webView.setTranslationY(Math.min(0, webView.getHeight() - keyboard - Float.parseFloat(bottom) * density)));
    }

    // The game draws 60 frames a second. A faster panel (120 Hz) shows nothing new on the extra
    // refreshes but runs every per-refresh pass twice (compositing, the input poll, the overlay
    // draws), which on a phone takes the main thread time the game and its audio need.
    private void preferSixtyHertz() {
        WindowManager.LayoutParams lp = getWindow().getAttributes();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            Display display = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R
                ? getDisplay()
                : getWindowManager().getDefaultDisplay();
            if (display != null) {
                Display.Mode current = display.getMode();
                Display.Mode best = null;
                for (Display.Mode mode : display.getSupportedModes()) {
                    boolean sameSize = mode.getPhysicalWidth() == current.getPhysicalWidth()
                        && mode.getPhysicalHeight() == current.getPhysicalHeight();
                    if (!sameSize) continue;
                    if (best == null
                        || Math.abs(mode.getRefreshRate() - 60f) < Math.abs(best.getRefreshRate() - 60f)) {
                        best = mode;
                    }
                }
                if (best != null) lp.preferredDisplayModeId = best.getModeId();
            }
        }
        lp.preferredRefreshRate = 60f;
        getWindow().setAttributes(lp);
    }

    private void applyImmersive() {
        WindowInsetsControllerCompat controller =
            WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        controller.hide(WindowInsetsCompat.Type.systemBars());
        controller.setSystemBarsBehavior(
            WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }

    private void emitBack(String edge) {
        if (getBridge() == null) return;
        final WebView webView = getBridge().getWebView();
        if (webView == null) return;
        webView.evaluateJavascript(
            "window.dispatchEvent(new CustomEvent('brock:back',{detail:'" + edge + "'}))", null);
    }
}
