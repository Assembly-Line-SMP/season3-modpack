BlockEvents.modification(event => {
    [
        'create:creative_motor',
        'create:creative_crate',
        'create:creative_fluid_tank',
        'createbigcannons:creative_autocannon_ammo_container',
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
        event.modify(element, block => {
            block.destroySpeed = 0
            block.explosionResistance = Infinity
        })
    });
})