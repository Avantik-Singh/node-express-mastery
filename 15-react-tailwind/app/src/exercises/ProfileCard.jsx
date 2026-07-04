// EXERCISE 1: style this profile card to match the Target.
// Only add Tailwind classes (className="...") — don't change the structure.
//
// Checklist (work top to bottom):
//  Card div:   max-w-sm, rounded-xl corners, thin gray-200 border, white bg,
//              p-6 padding, medium shadow
//  Avatar div: 4rem circle (h-16 w-16 rounded-full), blue-600 bg, white bold
//              xl text, centered with flex
//  Name h3:    mt-4, text-lg, semibold, gray-900
//  Role p:     text-sm, gray-500
//  Bio p:      mt-3, text-sm, relaxed line-height, gray-700
//  Badge span: pill (inline-block rounded-full px-3 py-1), green-100 bg,
//              green-800 text, text-xs, medium weight, mt-4
export default function ProfileCard() {
  return (
    <div className="">
      <div className="">A</div>
      <h3 className="">Ada Lovelace</h3>
      <p className="">First programmer · London</p>
      <p className="">
        Wrote the first algorithm intended to be carried out by a machine, a
        century before computers existed.
      </p>
      <span className="">● Available</span>
    </div>
  );
}
