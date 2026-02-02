import { GamePolygon } from "./GamePolygon2D";
import { GameVector2D } from "./GameVector2D";

export const getStarPolygon = (centerX: number, centerY: number, size: number, color: string): GamePolygon => {
    const vertices: GameVector2D[] = [];
    const points = 5;
    const outerRadius = size;
    const innerRadius = size / 2.5;

    for (let i = 0; i < points * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (Math.PI * i) / points - Math.PI / 2;
        vertices.push(new GameVector2D(
            centerX + Math.cos(angle) * radius,
            centerY + Math.sin(angle) * radius
        ));
    }

    return new GamePolygon(color, vertices);
};

export const getLightningPolygon = (centerX: number, centerY: number, size: number, color: string): GamePolygon => {
    // A jagged lightning bolt shape defined relative to centerX, centerY
    const s = size;
    const vertices = [
        new GameVector2D(centerX - s * 0.2, centerY - s * 0.5), // Top
        new GameVector2D(centerX + s * 0.3, centerY - s * 0.5), // Top-right
        new GameVector2D(centerX + s * 0.05, centerY - s * 0.1), // Middle-in
        new GameVector2D(centerX + s * 0.4, centerY - s * 0.1), // Middle-out
        new GameVector2D(centerX - s * 0.3, centerY + s * 0.5), // Bottom tip
        new GameVector2D(centerX - s * 0.05, centerY + s * 0.1), // Second middle-in
        new GameVector2D(centerX - s * 0.4, centerY + s * 0.1), // Second middle-out
    ];

    return new GamePolygon(color, vertices);
};

export const getHeartPolygon = (centerX: number, centerY: number, size: number, color: string): GamePolygon => {
    const vertices: GameVector2D[] = [];
    const points = 20;
    for (let i = 0; i < points; i++) {
        const t = (i / points) * Math.PI * 2;
        // parametric heart equation
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        vertices.push(new GameVector2D(centerX + x * (size / 16), centerY + y * (size / 16)));
    }
    return new GamePolygon(color, vertices);
};

export const getCrossPolygon = (centerX: number, centerY: number, size: number, color: string): GamePolygon => {
    const s = size / 2;
    const w = size / 6;
    const vertices = [
        new GameVector2D(centerX - w, centerY - s),
        new GameVector2D(centerX + w, centerY - s),
        new GameVector2D(centerX + w, centerY - w),
        new GameVector2D(centerX + s, centerY - w),
        new GameVector2D(centerX + s, centerY + w),
        new GameVector2D(centerX + w, centerY + w),
        new GameVector2D(centerX + w, centerY + s),
        new GameVector2D(centerX - w, centerY + s),
        new GameVector2D(centerX - w, centerY + w),
        new GameVector2D(centerX - s, centerY + w),
        new GameVector2D(centerX - s, centerY - w),
        new GameVector2D(centerX - w, centerY - w),
    ];
    return new GamePolygon(color, vertices);
};

export const getMoonPolygon = (centerX: number, centerY: number, size: number, color: string): GamePolygon => {
    const vertices: GameVector2D[] = [];
    const points = 15;
    // Outer arc
    for (let i = 0; i <= points; i++) {
        const angle = -Math.PI / 2 + (i / points) * Math.PI;
        vertices.push(new GameVector2D(centerX + Math.cos(angle) * size, centerY + Math.sin(angle) * size));
    }
    // Inner arc (offset to create crescent)
    const innerSize = size * 0.8;
    const offset = size * 0.4;
    for (let i = points; i >= 0; i--) {
        const angle = -Math.PI / 2 + (i / points) * Math.PI;
        vertices.push(new GameVector2D(centerX + offset + Math.cos(angle) * innerSize, centerY + Math.sin(angle) * innerSize));
    }
    return new GamePolygon(color, vertices);
};

export const getHexagonPolygon = (centerX: number, centerY: number, size: number, color: string): GamePolygon => {
    const vertices: GameVector2D[] = [];
    for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        vertices.push(new GameVector2D(centerX + Math.cos(angle) * size, centerY + Math.sin(angle) * size));
    }
    return new GamePolygon(color, vertices);
};

