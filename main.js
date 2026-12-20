const chart = require("./chart");

const loop = (world) => {
    while (chart.running()) {
        chart.update(world);
        chart.draw(world);
    }
};

const main = () => {
    const world = {};
    chart.setup(world);
    loop(world);
    chart.teardown();
};

main();
