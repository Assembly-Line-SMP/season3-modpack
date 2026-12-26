ServerEvents.tags('item', event => {
    [
        'create:creative_motor',
        'create:creative_crate',
        'create:creative_fluid_tank',
        'create:creative_blaze_cake',
        'simulated:creative_physics_staff',
        'createbigcannons:creative_autocannon_ammo_container',
        'simplecanister:creative_jerrycan',
        'numismatics:creative_vendor',
        'create_connected:creative_fluid_vessel',
        'aeronautics_utility_objects:creative_hydraulic_rod',
        'createpropulsion:creative_thruster',
        'createpropulsion:creative_vector_thruster',
        'powergrid:creative_voltage_source',
        'powergrid:creative_current_source',
        'powergrid:creative_current_resistor',
        'create_radar:creative_radar_plate',
        'createaddition:creative_energy'
    ].forEach(element => {
        event.add('c:creative', element)
    });
})