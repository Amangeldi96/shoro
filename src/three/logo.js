import logoUrl from '../assets/logo.png'

// Shared logo image, used to stamp the Шоро mark onto bottle and barrel textures.
export const logo = new Image()
logo.src = logoUrl

export function logoMask(c, x, y, w, h, color) {
  const tmp = document.createElement('canvas')
  tmp.width = 340
  tmp.height = 140
  const t = tmp.getContext('2d')
  if (logo.complete && logo.naturalWidth) {
    t.drawImage(logo, 0, 0, 340, 140)
    t.globalCompositeOperation = 'source-in'
    t.fillStyle = color
    t.fillRect(0, 0, 340, 140)
    c.drawImage(tmp, x, y, w, h)
  } else {
    c.fillStyle = color
    c.font = 'italic 900 ' + h * 0.85 + 'px Georgia'
    c.textAlign = 'center'
    c.fillText('Шоро', x + w / 2, y + h * 0.8)
  }
}
