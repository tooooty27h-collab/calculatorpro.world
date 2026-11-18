export type ShapeType = 'rectangle' | 'triangle' | 'circle' | 'trapezoid' | 'parallelogram' | 'square';

export interface GeometryResult {
  area: number;
  perimeter: number;
}

export function calculateGeometry(shape: ShapeType, dims: Record<string, number>): GeometryResult {
  let area = 0;
  let perimeter = 0;

  switch (shape) {
    case 'rectangle':
      area = dims.length * dims.width;
      perimeter = 2 * (dims.length + dims.width);
      break;
    case 'triangle':
      area = 0.5 * dims.base * dims.height;
      perimeter = dims.sideA + dims.sideB + dims.base;
      break;
    case 'circle':
      area = Math.PI * dims.radius * dims.radius;
      perimeter = 2 * Math.PI * dims.radius;
      break;
    case 'trapezoid':
      area = 0.5 * (dims.sideA + dims.sideB) * dims.height;
      perimeter = dims.sideA + dims.sideB + dims.length + dims.width;
      break;
    case 'parallelogram':
      area = dims.base * dims.height;
      perimeter = 2 * (dims.base + dims.sideA);
      break;
    case 'square':
      area = dims.side * dims.side;
      perimeter = 4 * dims.side;
      break;
  }

  return {
    area: Math.round(area * 100) / 100,
    perimeter: Math.round(perimeter * 100) / 100,
  };
}
