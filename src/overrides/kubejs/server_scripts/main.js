ServerEvents.recipes(event => {
    const transitional = 'create:incomplete_precision_mechanism' // Making a constant to store the transitional item makes the code more readable
    event.recipes.create.sequenced_assembly(
        // Outputs:
        [
            CreateItem.of('minecraft:elytra')
        ],
        // Input:
        'create:white_sail',
        // Sequence:
        [
            event.recipes.create.filling(transitional, [Fluid.of('aeronautics:levitite_blend'), transitional]),
            event.recipes.create.filling(transitional, [Fluid.of('petrochem:plastic'), transitional]),
            event.recipes.create.cutting(transitional, transitional).processingTime(200),
            event.recipes.create.filling(transitional, [Fluid.of('create_dragons_plus:dragon_breath'), transitional]),
            event.recipes.create.deploying(transitional, [transitional, 'minecraft:slime_ball']),
        ]
    )
    .transitionalItem(transitional) // Set the transitional item
    .loops(4) // Set the number of loops
    event.replaceInput(
  { output: 'createcobblestone:generator' },         // Arg 1: the filter
  'create:brass_ingot',                    // Arg 2: the item to replace
  Ingredient.of('create:andesite_alloy')  // Arg 3: the item to replace it with 
  // Do /kjs hand with the items you want to use to see all their tags.
)
    event.recipes.create.mixing([Fluid.of('supplementaries:lumisene'), 'minecraft:black_dye'], Fluid.of('petrochem:lubricant'))
});
// Extra items in tags
ServerEvents.tags('fluid', event => {
    event.add('petrochem:diesel', 'createaddition:bioethanol')
});