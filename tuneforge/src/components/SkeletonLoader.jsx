import './SkeletonLoader.css'

export default function SkeletonLoader({ width = '100%', height = '100px', radius = '8px', count = 1 }) {
  return (
    <>
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="skeleton"
          style={{ width, height, borderRadius: radius }}
        />
      ))}
    </>
  )
}
