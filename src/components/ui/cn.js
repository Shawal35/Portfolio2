// Joins class names, skipping empty or falsy values.
export const cn = (...classes) => classes.filter(Boolean).join(' ');

// Shared easing for every entrance animation.
export const EASE = [0.22, 1, 0.36, 1];
