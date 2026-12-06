fn main() {
    for dir in std::env::args().skip(1) {
        let t = std::time::Instant::now();
        let r = nartya_core::downloads::remux::remux_dir(std::path::Path::new(&dir));
        println!("{dir} -> {r:?} en {:?}", t.elapsed());
    }
}
