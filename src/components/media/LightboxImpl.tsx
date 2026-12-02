import YARL, { type SlideImage } from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'

export default function LightboxImpl({
  slides,
  index,
  onClose,
}: {
  slides: SlideImage[]
  index: number
  onClose: () => void
}) {
  return (
    <YARL
      open
      close={onClose}
      index={index}
      slides={slides.map((s) => ({ ...s, description: s.alt }))}
      plugins={[Zoom, Captions]}
      zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
      captions={{ descriptionTextAlign: 'center' }}
      carousel={{ finite: slides.length <= 1 }}
      render={
        slides.length <= 1 ? { buttonPrev: () => null, buttonNext: () => null } : undefined
      }
      styles={{ container: { backgroundColor: 'rgba(14, 12, 22, 0.94)' } }}
      controller={{ closeOnBackdropClick: true }}
    />
  )
}
