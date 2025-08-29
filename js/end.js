import {
  Application,
  Assets,
  Container,
  Sprite,
  Rectangle,
  Texture,
  AnimatedSprite,
} from "pixi.js";

async function build() {
  // Create a new application
  const app = new Application();

  // Initialize the application
  await app.init({ background: "white", width: 800, height: 200 });

  // Append the application canvas to the document body
  document.getElementsByClassName("end-game")[0].appendChild(app.canvas);

  // Create and add a container to the stage
  const container = new Container();

  app.stage.addChild(container);

  // Load the bunny texture
  const spriteSheetUrl = "assets/dn.png";
  const texture = await Assets.load(spriteSheetUrl);

  // 5. Create an array to hold the animation frames.
  const frames = [];

  // 6. Define the frame width and height from your sprite sheet.
  // In this example, the image is 400x100 and we have 4 frames in a row.
  const frameWidth = 87;
  const frameHeight = 96;
  const numFrames = 1;

  const baseTexture = texture.baseTexture;

  const positions = [
    {
      x: 1680,
      width: 86,
    },
    {
      x: 1767,
      width: 87,
    },
    {
      x: 1854,
      width: 87,
    },
    {
      x: 1942,
      width: 87,
    },
  ];

  for (let position of positions) {
    const frameRectangle = new Rectangle(
      position.x,
      0,
      position.width,
      frameHeight
    );
    const frameTexture = new Texture({
      source: baseTexture,
      frame: frameRectangle,
    }); // Use the base texture and rectangle
    frames.push(frameTexture);
  }
  const animatedSprite = new AnimatedSprite(frames);
  animatedSprite.animationSpeed = 0.1;
  animatedSprite.anchor.set(0.5); // Set anchor to center for perfect centering.
  animatedSprite.scale.set(1.5);
  animatedSprite.play();

  app.ticker.add(() => {
    // This will be called every frame
    animatedSprite.x += 3;
    animatedSprite.y = app.renderer.height / 2;
    // If the sprite goes off the right side of the screen, reset its position
    if (animatedSprite.x > app.renderer.width + animatedSprite.width / 2) {
      animatedSprite.x = -animatedSprite.width / 2;
    }
  });

  app.stage.addChild(animatedSprite);
}

build();
