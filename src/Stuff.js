export class Stuff {
  constructor(parameters = {}) {
    this.name = parameters.name || "";
    this.x = parameters.x || 0;
    this.y = parameters.y || 0;
    this.z = parameters.z || 0;

    this.rotationY = parameters.rotationY || 0;
    this.rotationX = parameters.rotationX || 0;
    this.rotationZ = parameters.rotationZ || 0;
  }
}
