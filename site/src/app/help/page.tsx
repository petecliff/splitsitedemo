export default function HelpPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">How to Make Scones</h1>
      <p className="text-gray-500 mb-8">A simple guide to classic British scones.</p>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-3">Ingredients</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>450 g self-raising flour, plus extra for dusting</li>
          <li>2 tsp baking powder</li>
          <li>85 g butter, chilled and cubed</li>
          <li>3 tbsp caster sugar</li>
          <li>175 ml milk</li>
          <li>1 egg, beaten (for glazing)</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-800 mb-3">Instructions</h2>
        <ol className="list-decimal list-inside text-gray-700 space-y-2">
          <li>Preheat your oven to 220 °C (200 °C fan / gas mark 7).</li>
          <li>
            Sift the flour and baking powder into a large bowl. Rub in the
            butter with your fingertips until the mixture resembles fine
            breadcrumbs.
          </li>
          <li>
            Stir in the sugar. Gradually add the milk, mixing with a knife
            until you have a soft, slightly sticky dough.
          </li>
          <li>
            Turn the dough onto a lightly floured surface and gently pat it
            out to about 2 cm thick — avoid overworking it.
          </li>
          <li>
            Stamp out rounds with a 5 cm round cutter and place them on a
            lined baking tray.
          </li>
          <li>Brush the tops with beaten egg for a golden finish.</li>
          <li>
            Bake for 12–15 minutes until well risen and golden brown. Cool
            briefly on a wire rack.
          </li>
          <li>Serve warm with clotted cream and jam.</li>
        </ol>
      </section>
    </div>
  );
}
