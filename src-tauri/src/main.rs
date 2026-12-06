#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    // Sous Linux, le rendu DMABUF de WebKitGTK laisse la fenêtre noire avec certains pilotes
    // graphiques (NVIDIA, Wayland). On le coupe, sauf si l'utilisateur a déjà choisi.
    #[cfg(target_os = "linux")]
    if std::env::var_os("WEBKIT_DISABLE_DMABUF_RENDERER").is_none() {
        std::env::set_var("WEBKIT_DISABLE_DMABUF_RENDERER", "1");
    }
    // Le décodage matériel de GStreamer (VA-API, NVDEC) rendait chez certains une image grise où
    // seuls les mouvements se dessinaient. Le décodage logiciel (gstreamer1.0-libav, exigé par le
    // .deb, embarqué dans l'AppImage) est fiable et léger pour de l'anime. Rang 0 = jamais choisi
    // automatiquement. NARTYA_HW_DECODE=1, ou un GST_PLUGIN_FEATURE_RANK déjà posé, rend la main.
    #[cfg(target_os = "linux")]
    if std::env::var_os("GST_PLUGIN_FEATURE_RANK").is_none()
        && std::env::var_os("NARTYA_HW_DECODE").is_none()
    {
        const HW_DECODERS: &[&str] = &[
            "vah264dec", "vah265dec", "vavp8dec", "vavp9dec", "vaav1dec",
            "vaapih264dec", "vaapih265dec", "vaapivp8dec", "vaapivp9dec", "vaapiav1dec",
            "vaapidecodebin", "nvh264dec", "nvh265dec", "nvvp9dec", "nvav1dec",
            "nvh264sldec", "nvh265sldec",
        ];
        let ranks: Vec<String> = HW_DECODERS.iter().map(|d| format!("{d}:0")).collect();
        std::env::set_var("GST_PLUGIN_FEATURE_RANK", ranks.join(","));
    }
    nartya_lib::run();
}
