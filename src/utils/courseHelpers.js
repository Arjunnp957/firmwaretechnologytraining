/**
 * COURSE HELPERS
 * ---------------------------------------------------------------
 * Everything about courses is read from src/data/courses.js.
 * Hidden courses (isActive: false) are never returned.
 */

import courses from '../data/courses'
import categories from '../data/categories'
import { getActiveSorted } from './dataHelpers'

/** All visible courses, in display order. */
export function getActiveCourses() {
  return getActiveSorted(courses)
}

/** Visible courses marked featured: true (used on the Home page). */
export function getFeaturedCourses(limit) {
  const featured = getActiveCourses().filter((course) => course.featured)
  return typeof limit === 'number' ? featured.slice(0, limit) : featured
}

/**
 * Find one visible course by its slug (the part of the web address
 * after /courses/). Returns undefined if not found or hidden, so the
 * page can show the 404 / "course not found" message.
 */
export function getCourseBySlug(slug) {
  return getActiveCourses().find((course) => course.slug === slug)
}

/**
 * Other visible courses in the same category as the given course,
 * excluding the course itself.
 */
export function getRelatedCourses(course, limit = 3) {
  if (!course) return []
  return getActiveCourses()
    .filter((c) => c.category === course.category && c.id !== course.id)
    .slice(0, limit)
}

/** Intrinsic dimensions keyed by course thumbnail path (used for width/height hints on lazy images). */
const COURSE_THUMBNAIL_DIMENSIONS = {
  '/images/courses/mern.avif': { width: 750, height: 422 },
  '/images/courses/react.webp': { width: 1920, height: 1357 },
  '/images/courses/python.webp': { width: 1800, height: 1108 },
  '/images/courses/data.jpg': { width: 600, height: 350 },
  '/images/courses/Java-Logo.png': { width: 4000, height: 2500 },
  '/images/courses/network.jpg': { width: 1672, height: 941 },
  '/images/courses/cld.jpg': { width: 1500, height: 868 },
  '/images/courses/cyber.jpg': { width: 1024, height: 576 },
  '/images/courses/ui-ux.jpg': { width: 600, height: 400 },
  '/images/courses/software-testing1s.jpg': { width: 1280, height: 800 },
  '/images/courses/technician.jpg': { width: 700, height: 477 },
  '/images/courses/devops.jpg': { width: 3000, height: 2000 },
  '/images/courses/digi.jpg': { width: 1170, height: 400 },
  '/images/courses/ai.webp': { width: 926, height: 572 },
  '/images/courses/mobile.webp': { width: 480, height: 270 },
  '/images/courses/gd.webp': { width: 636, height: 358 },
  '/images/courses/laptop.jpeg': { width: 500, height: 333 },
  '/images/courses/linux.webp': { width: 1000, height: 520 },
}

export function getCourseThumbnailDimensions(thumbnail) {
  return COURSE_THUMBNAIL_DIMENSIONS[thumbnail] || null
}

/** The display name for a category slug, e.g. 'web-development'. */
export function getCategoryName(slug) {
  const match = categories.find((category) => category.slug === slug)
  return match ? match.name : slug
}
