export default function HelpPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        How to Make Brownies
      </h1>
      <p className="text-gray-500 mb-8">
        A guide to rich, fudgy chocolate brownies.
      </p>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-3">
          Ingredients
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>200 g dark chocolate (70 % cocoa), broken into pieces</li>
          <li>150 g unsalted butter, cubed</li>
          <li>250 g caster sugar</li>
          <li>3 large eggs</li>
          <li>1 tsp vanilla extract</li>
          <li>100 g plain flour</li>
          <li>30 g cocoa powder</li>
          <li>Pinch of salt</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-800 mb-3">
          Instructions
        </h2>
        <ol className="list-decimal list-inside text-gray-700 space-y-2">
          <li>
            Preheat your oven to 180 °C (160 °C fan / gas mark 4). Grease and
            line a 20 cm square tin with baking paper.
          </li>
          <li>
            Place the chocolate and butter in a heatproof bowl over a pan of
            barely simmering water. Stir until melted and smooth, then remove
            from the heat and allow to cool for 5 minutes.
          </li>
          <li>
            In a large bowl, whisk the sugar and eggs together for 2–3 minutes
            until pale and slightly thickened. Stir in the vanilla extract.
          </li>
          <li>Pour the cooled chocolate mixture into the egg mixture and fold together.</li>
          <li>
            Sift in the flour, cocoa powder, and salt. Fold gently until just
            combined — do not overmix.
          </li>
          <li>
            Pour the batter into the prepared tin and spread evenly. Bake for
            20–25 minutes until the top is set and a slight crust has formed,
            but the centre is still a little fudgy.
          </li>
          <li>
            Leave to cool completely in the tin before lifting out and cutting
            into squares.
          </li>
        </ol>
      </section>
    </div>
  );
}
