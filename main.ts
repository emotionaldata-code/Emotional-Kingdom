import { GameCube3D } from "./Entity/3d/GameCube3D"
import { GameVector3D } from "./Entity/3d/GameVector3D"
import { InputHandler } from "./Core/InputHandler"

const canvas = document.getElementById("game") as HTMLCanvasElement

canvas.width = window.innerWidth
canvas.height = window.innerHeight
canvas.style.backgroundColor = "#000"

const input = new InputHandler()
const cube = new GameCube3D(new GameVector3D(-0.5, 0.5, 2), "green")
const cube2 = new GameCube3D(new GameVector3D(0.5, 0.5, 2), "red")
const cube3 = new GameCube3D(new GameVector3D(-0.5, -0.5, 2), "blue")
const cube4 = new GameCube3D(new GameVector3D(0.5, -0.5, 2), "yellow")

const polygons = [cube, cube2, cube3, cube4]
const ctx = canvas.getContext("2d") as CanvasRenderingContext2D
const viewCenter = new GameVector3D(0, 0, 0)

function handleInput() {
    const moveStep = 0.005;
    const rotStep = 0.005;

    // Movement
    if (input.isKeyDown('w')) polygons.forEach(p => p.move(0, 0, -moveStep));
    if (input.isKeyDown('s')) polygons.forEach(p => p.move(0, 0, moveStep));
    if (input.isKeyDown('a')) polygons.forEach(p => p.move(moveStep, 0, 0));
    if (input.isKeyDown('d')) polygons.forEach(p => p.move(-moveStep, 0, 0));

    // View Rotation via Mouse
    if (input.mouse.isPressed) {
        if (input.mouse.dx !== 0) {
            polygons.forEach(p => p.rotate_view_xz(input.mouse.dx * rotStep, viewCenter));
        }
        if (input.mouse.dy !== 0) {
            polygons.forEach(p => p.rotate_view_yz(-input.mouse.dy * rotStep, viewCenter));
        }
    }

    // Reset mouse deltas for next frame
    input.resetDeltas();
}

function gameLoop() {
    handleInput();

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    for (const polygon of polygons) {
        polygon.draw(ctx)
        //polygon.rotate_yz(0.01)
    }

    requestAnimationFrame(gameLoop)
}

gameLoop()