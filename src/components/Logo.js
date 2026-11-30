// Orijinal logo işareti: public/logo-mark.png (şeffaf arka planlı).
// Yazı kısmı canlı metin olarak Header/Footer'da yazılır (dile göre).
export default function LogoMark({ width = 64 }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-mark.png"
      alt=""
      width={width}
      height={Math.round((width * 318) / 435)}
      style={{ display: 'block', height: 'auto' }}
    />
  );
}
