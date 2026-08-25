export default function PoemPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">A Short Poem</h1>
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8 max-w-md">
        <blockquote className="text-gray-700 text-lg leading-loose italic space-y-1">
          <p>The wind drifts softly through the trees,</p>
          <p>Carrying whispers on the breeze.</p>
          <p>Stars appear at close of day,</p>
          <p>As golden sunlight fades away.</p>
          <p>The world grows still, the sky turns deep,</p>
          <p>And gently all the meadows sleep.</p>
        </blockquote>
      </div>
    </div>
  );
}
