/**
 * Neon visual effects for Arcade games!
 */
//% weight=100 color=#FF00FF icon="\uf1e6"
namespace neon {

    let particles: Sprite[] = [];

    /**
     * Create a cool particle explosion at a position
     */
    //% block="neon explosion at x %x y %y color %color=neonColor size %size|| lifetime %lifetime"
    //% x.defl=80 y.defl=60 color.defl=NeonColor.Pink size.defl=8 lifetime.defl=500
    //% group="Explosions"
    export function explosion(x: number, y: number, color: NeonColor, size: number = 8, lifetime: number = 500) {
        for (let i = 0; i < size; i++) {
            let p = sprites.create(img`.`, SpriteKind.Projectile);
            p.setPosition(x, y);
            p.setVelocity(randint(-80, 80), randint(-80, 80));
            p.setFlag(SpriteFlag.AutoDestroy, true);
            p.lifespan = lifetime;
            p.setImage(createNeonParticle(color));
            particles.push(p);
        }
        screenShake(4, 200);
    }

    /**
     * Add a neon trail to a sprite (call in game update)
     */
    //% block="add neon trail to %sprite=variables(sprite) color %color=neonColor"
    //% group="Trails"
    export function addTrail(sprite: Sprite, color: NeonColor) {
        if (!sprite) return;
        let trail = sprites.create(createNeonParticle(color), SpriteKind.Projectile);
        trail.setPosition(sprite.x, sprite.y);
        trail.setFlag(SpriteFlag.Ghost, true);
        trail.lifespan = 300;
        trail.setVelocity(0, 0);
    }

    /**
     * Screen shake effect
     */
    //% block="screen shake intensity %intensity duration %ms"
    //% intensity.defl=5 ms.defl=300
    //% group="Camera"
    export function screenShake(intensity: number = 5, ms: number = 300) {
        // Simple shake implementation using camera offset (requires arcade-camera-offset or manual)
        // For built-in, we can use scene.cameraShake if available, or custom
        scene.cameraShake(intensity, ms);
    }

    /**
     * Neon colors
     */
    export enum NeonColor {
        //% block=pink
        Pink = 0xFF00FF,
        //% block=cyan
        Cyan = 0x00FFFF,
        //% block=green
        Green = 0x00FF00,
        //% block=yellow
        Yellow = 0xFFFF00,
        //% block=purple
        Purple = 0xAA00FF
    }

    function createNeonParticle(c: NeonColor): Image {
        let img = image.create(3, 3);
        img.fill(c);
        return img;
    }

    // Auto-update trails (call this in your game loop if desired)
    game.onUpdate(() => {
        // Optional: fade or clean particles
    });
}
