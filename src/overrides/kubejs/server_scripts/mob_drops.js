ServerEvents.recipes(event => {
  event.recipes.create.deploying(['blaze_rod', 'supplementaries:ash'], ['create:cardboard_sword', 'create:blaze_cake'])

  event.recipes.create.haunting('rotten_flesh', Ingredient.of('#minecraft:meat'))

  event.recipes.create.mixing('wet_sponge', [Item.of('farmersdelight:tree_bark', 20), Item.of('petrochem:caustic_soda', 4), Item.of('petrochem:salt_dust', 1), Fluid.of('powergrid:acid', 100)])
  event.recipes.create.pressing('sponge', 'wet_sponge')

  event.recipes.create.compacting('leather', [Item.of('dried_kelp', 16), Item.of('createpropulsion:pine_resin', 8)]).heated()

  event.recipes.create.mixing('farmersdelight:ham', [Fluid.of('create_enchantment_industry:experience', 250), Fluid.of('fruitsdelight:hamimelon_jello', 250)])
  event.recipes.create.mixing('porkchop', [Fluid.of('create_enchantment_industry:experience', 250), Fluid.of('fruitsdelight:hawberry_jello', 250)])
  event.recipes.create.mixing('chicken', [Fluid.of('create_enchantment_industry:experience', 250), Fluid.of('fruitsdelight:orange_jello', 250)])
  event.recipes.create.mixing('rabbit', [Fluid.of('create_enchantment_industry:experience', 250), Fluid.of('fruitsdelight:cranberry_jello', 250)])
  event.recipes.create.mixing('beef', [Fluid.of('create_enchantment_industry:experience', 250), Fluid.of('fruitsdelight:durian_jello', 250)])
  event.recipes.create.mixing('mutton', [Fluid.of('create_enchantment_industry:experience', 250), Fluid.of('fruitsdelight:pineapple_jello', 250)])
})