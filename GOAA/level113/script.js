
class Shape {
  constructor(length, width, color, coordinates) {
    this.length = length;
    this.width = width;
    this.color = color;
    this.coordinates = coordinates;
  }

  changeLength(newLength) {
    this.length = newLength;
  }

  changeWidth(newWidth) {
    this.width = newWidth;
  }

  changeColor(newColor) {
    this.color = newColor;
  }

  moveCoordinates(newX, newY) {
    this.coordinates = [newX, newY];
  }

  draw() {
    console.log(`კოორდინატებზე - ${this.coordinates} იხატება ფიგურა, რომლის ზომებია ${this.length}/${this.width}, რომლის ფერია ${this.color}.`);
  }
}


class Circle extends Shape {
  draw() {
    console.log(`კოორდინატებზე - ${this.coordinates} იხატება წრე, რომლის დიამეტრია ${this.length}, ფერია ${this.color}.`);
  }
}

class Rectangle extends Shape {
  draw() {
    console.log(`კოორდინატებზე - ${this.coordinates} იხატება მართკუთხედი, რომლის ზომებია ${this.length}/${this.width}, რომლის ფერია ${this.color}.`);
  }
}

class Triangle extends Shape {
  draw() {
    console.log(`კოორდინატებზე - ${this.coordinates} იხატება სამკუთხედი, რომლის ზომებია ${this.length}/${this.width}, რომლის ფერია ${this.color}.`);
  }
}



const shape = new Shape(10, 20, 'ლურჯი', [5, 10]);
shape.draw();

const circle = new Circle(15, 15, 'წითელი', [0, 0]);
circle.draw();
circle.changeColor('მწვანე');
circle.moveCoordinates(10, 25);
circle.draw();

const rectangle = new Rectangle(20, 30, 'ყვითელი', [7, 14]);
rectangle.draw();

const triangle = new Triangle(12, 18, 'შავი', [3, 8]);
triangle.draw();
