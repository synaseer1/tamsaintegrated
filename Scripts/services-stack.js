// Import Matter.js modules
const { Engine, Render, Runner, Bodies, World, Mouse, MouseConstraint, Events, Body } = Matter;

// Create a variable to track if Matter.js is initialized
let isMatterInitialized = false;

// Function to initialize Matter.js
function initializeMatter() {
    if (isMatterInitialized) return;
    isMatterInitialized = true;

    // Create the physics engine
    const engine = Engine.create();
    const world = engine.world;

    // Set gravity for piling effect
    engine.gravity.y = 1;

    // Get the canvas dimensions
    const canvasWidth = window.innerWidth;
    const canvasHeight = window.innerHeight * 0.7;

    // Create the renderer
    const render = Render.create({
        element: document.getElementById('canvas-container'),
        engine: engine,
        options: {
            width: canvasWidth,
            height: canvasHeight,
            wireframes: false,
            background: '#121212' // Dark background
        }
    });

    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    // Block colors and labels
    const colors = ['#FF6F61', '#F3C300', '#6AB187', '#92A8D1', '#F7CAC9'];
    const labels = [
        'Set & Decor for Events',
        'Exhibitions & Trade Shows',
        'Stall Design and Execution',
        'Kiosk for Promotions',
        'Product Launches',
        'Conferences',
        'Dealers Meet',
        'Corporate Events',
        'Fabrication & Production',
      ];
      
      

    // Helper function to calculate block size based on label length
    function calculateBlockSize(label) {
        const context = document.createElement('canvas').getContext('2d');
        context.font = '400 18px Poppins';
        const textWidth = context.measureText(label).width;
        const padding = 20; // Add padding around the text
        return textWidth + padding * 2; // Total block width
    }

    // Helper function to create blocks
    function createBlock(x, y, label, color) {
        const blockWidth = calculateBlockSize(label);
        const blockHeight = 50;

        return Bodies.rectangle(x, y, blockWidth, blockHeight, {
            render: {
                fillStyle: color,
                strokeStyle: '#000',
                lineWidth: 2
            },
            chamfer: { radius: 25 }, // Rounded corners
            label: label, // Attach the label for rendering
            isStatic: false
        });
    }

    // Create and add blocks to the world
    const blocks = [];
    labels.forEach((label, index) => {
        const x = Math.random() * canvasWidth;
        const y = Math.random() * -200; // Randomly place above the screen
        const color = colors[index % colors.length];
        const block = createBlock(x, y, label, color);
        World.add(world, block);
        blocks.push(block);
    });

    // Add static ground
    const ground = Bodies.rectangle(canvasWidth / 2, canvasHeight - 20, canvasWidth, 40, {
        isStatic: true,
        render: { fillStyle: '#000000' }
    });
    World.add(world, ground);

    // Add static walls
    const wallThickness = 50;
    const leftWall = Bodies.rectangle(-wallThickness / 2, canvasHeight / 2, wallThickness, canvasHeight, {
        isStatic: true,
        render: { fillStyle: '#222' }
    });
    const rightWall = Bodies.rectangle(canvasWidth + wallThickness / 2, canvasHeight / 2, wallThickness, canvasHeight, {
        isStatic: true,
        render: { fillStyle: '#222' }
    });
    World.add(world, [leftWall, rightWall]);

    // Add mouse control
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: {
            stiffness: 0.2,
            render: { visible: false }
        }
    });
    World.add(world, mouseConstraint);

    // Prevent movement during resizing
    let resizing = false;

    // Prevent blocks from exiting the canvas
    Events.on(engine, 'afterUpdate', () => {
        blocks.forEach(block => {
            const x = block.position.x;
            const y = block.position.y;
            const blockWidth = block.bounds.max.x - block.bounds.min.x;
            const blockHeight = 50;
            const dampingFactor = 0.5; // Reduce bounce on collision

            // Prevent blocks from going outside the left and right boundaries
            if (x - blockWidth / 2 < 0) {
                Body.setPosition(block, { x: blockWidth / 2, y: y });
                Body.setVelocity(block, { x: Math.abs(block.velocity.x) * dampingFactor, y: block.velocity.y });
            }
            if (x + blockWidth / 2 > canvasWidth) {
                Body.setPosition(block, { x: canvasWidth - blockWidth / 2, y: y });
                Body.setVelocity(block, { x: -Math.abs(block.velocity.x) * dampingFactor, y: block.velocity.y });
            }

            // Prevent blocks from going outside the top boundary
            if (y - blockHeight / 2 < 0) {
                Body.setPosition(block, { x: x, y: blockHeight / 2 });
                Body.setVelocity(block, { x: block.velocity.x, y: Math.abs(block.velocity.y) * dampingFactor });
            }

            // Prevent blocks from going outside the bottom boundary
            if (y + blockHeight / 2 > canvasHeight) {
                Body.setPosition(block, { x: x, y: canvasHeight - blockHeight / 2 });
                Body.setVelocity(block, { x: block.velocity.x, y: -Math.abs(block.velocity.y) * dampingFactor });
            }
        });
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        resizing = true;

        const newWidth = window.innerWidth;
        const newHeight = window.innerHeight * 0.7;

        // Update the canvas size
        render.options.width = newWidth;
        render.options.height = newHeight;

        // Adjust ground and walls
        Body.setPosition(ground, { x: newWidth / 2, y: newHeight - 20 });
        Body.setVertices(ground, [
            { x: 0, y: newHeight - 20 },
            { x: newWidth, y: newHeight - 20 },
            { x: newWidth, y: newHeight },
            { x: 0, y: newHeight }
        ]);

        Body.setPosition(rightWall, { x: newWidth + wallThickness / 2, y: newHeight / 2 });

        // Temporarily make blocks static
        blocks.forEach(block => block.isStatic = true);

        // Adjust block sizes
        blocks.forEach(block => {
            const newBlockWidth = calculateBlockSize(block.label);
            Body.scale(block, newBlockWidth / (block.bounds.max.x - block.bounds.min.x), 1);
        });

        // Restore block movement after resizing
        setTimeout(() => {
            blocks.forEach(block => block.isStatic = false);
            resizing = false;
        }, 300);
    });

    // Render labels on blocks
    Events.on(render, 'afterRender', () => {
        const context = render.context;

        blocks.forEach(block => {
            const { x, y } = block.position;
            const angle = block.angle;

            context.font = '400 18px Poppins';
            context.textAlign = 'center';
            context.textBaseline = 'middle';
            context.fillStyle = '#000';

            context.save();
            context.translate(x, y);
            context.rotate(angle);

            context.fillText(block.label, 0, 0);
            context.restore();
        });
    });

    // Allow mouse scrolling on canvas without freezing
    render.canvas.addEventListener('wheel', (event) => {
        if (!mouseConstraint.body) {
            event.stopPropagation();
        }
    }, { passive: false });
}

// Lazy load Matter.js canvas
const canvasContainer = document.getElementById('canvas-container');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            initializeMatter();
        }
    });
}, { threshold: 0.1 });

observer.observe(canvasContainer);

// Tab switching functionality
document.querySelectorAll(".elements").forEach(tab => {
    tab.addEventListener("click", () => {
        // Remove active class from all tabs and contents
        document.querySelectorAll(".elements").forEach(el => el.classList.remove("active"));
        document.querySelectorAll(".tab-content").forEach(content => content.classList.remove("active"));

        // Add active class to the clicked tab and corresponding content
        tab.classList.add("active");
        document.getElementById(tab.dataset.tab).classList.add("active");
    });
});
