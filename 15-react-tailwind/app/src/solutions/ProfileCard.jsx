// LESSON 1 SOLUTION — every class explained.
export default function ProfileCard() {
  return (
    <div
      className="max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-md"
      // max-w-sm            cap the width at 24rem so it doesn't stretch
      // rounded-xl          large border radius (0.75rem)
      // border              1px solid border (enables it)
      // border-gray-200     ...colored light gray
      // bg-white            white background
      // p-6                 1.5rem padding on all sides
      // shadow-md           medium drop shadow for elevation
    >
      <div
        className="h-16 w-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold"
        // h-16 w-16          fixed 4rem square
        // rounded-full       fully round = a circle
        // bg-blue-600        brand blue background
        // text-white         white letter
        // flex items-center justify-center   center the letter both ways
        // text-xl font-bold  big bold letter
      >
        A
      </div>

      <h3
        className="mt-4 text-lg font-semibold text-gray-900"
        // mt-4               space above (separates from avatar)
        // text-lg            slightly larger font
        // font-semibold      600 weight
        // text-gray-900      near-black (softer than pure black)
      >
        Ada Lovelace
      </h3>

      <p
        className="text-sm text-gray-500"
        // text-sm text-gray-500   smaller + muted = secondary info
      >
        First programmer · London
      </p>

      <p
        className="mt-3 text-sm leading-relaxed text-gray-700"
        // mt-3               separate from the role line
        // leading-relaxed    looser line-height for readability
      >
        Wrote the first algorithm intended to be carried out by a machine, a
        century before computers existed.
      </p>

      <span
        className="mt-4 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800"
        // inline-block       so margin-top applies to the span
        // rounded-full px-3 py-1   pill shape
        // bg-green-100 text-green-800   light bg + dark text of SAME hue = classic badge
        // text-xs font-medium      small but readable
      >
        ● Available
      </span>
    </div>
  );
}
