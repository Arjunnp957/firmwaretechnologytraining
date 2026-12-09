/**
 * GALLERY PHOTOS (shown on the Home page, click to enlarge)
 * ---------------------------------------------------------------
 * To add a photo:
 *   1. Save the image in public/images/gallery/ (e.g. classroom-1.jpg)
 *   2. Add a new entry below with image: '/images/gallery/classroom-1.jpg'
 *
 * Fields:
 * - caption: short description (also used as the image alt text)
 * - image: path starting with /images/
 * - isActive: true to show, false to hide
 * - displayOrder: lower numbers appear first
 *
 * !! PLACEHOLDER CONTENT !! These entries point to a generic
 * placeholder image. Replace them with real institute photos.
 */

const gallery = [
  { id: 1, caption: 'computer lab', image: '/images/gallery/lab.jfif', width: 736, height: 981, isActive: true, displayOrder: 1 },
  { id: 2, caption: 'classroom', image: '/images/gallery/class.jfif', width: 736, height: 736, isActive: true, displayOrder: 2 },
  { id: 3, caption: 'conference room', image: '/images/gallery/class2.jfif', width: 720, height: 960, isActive: true, displayOrder: 3 },
  { id: 4, caption: 'workshop', image: '/images/gallery/student.jfif', width: 736, height: 872, isActive: true, displayOrder: 4 },
  { id: 5, caption: 'school event', image: '/images/gallery/student1.jfif', width: 736, height: 1308, isActive: true, displayOrder: 5 },
  { id: 6, caption: 'practical session', image: '/images/gallery/techn.jfif', width: 735, height: 412, isActive: true, displayOrder: 6 },
]

export default gallery
