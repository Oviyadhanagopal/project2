const area = {
      element: document.getElementById("area"),
      width: 600,
      height: 400
    };

    
    function moveTo(ball, x, y) {
      ball.element.style.left = x + "px";
      ball.element.style.top = y + "px";
    }

    
    function changeDirectionIfNecessary(ball, x, y) {
      if (x <= 0 || x >= area.width - ball.width) {
        ball.dx = -ball.dx;
      }
      if (y <= 0 || y >= area.height - ball.height) {
        ball.dy = -ball.dy;
      }
    }

    
    function create(color, dx, dy) {
      const newBall = {
        dx: dx,
        dy: dy,
        width: 40,
        height: 40
      };

      const div = document.createElement("div");
      div.className = "ball";
      div.style.backgroundColor = color;
      newBall.element = div;
      area.element.appendChild(div);

      return newBall;
    }

    
    function update(ball, x, y) {
      moveTo(ball, x, y);
      changeDirectionIfNecessary(ball, x, y);
      setTimeout(() => {
        update(ball, x + ball.dx, y + ball.dy);
      }, 16); 
    }

   
    const ball1 = create("blue", 4, 3);
    const ball2 = create("red", 2, 5);
    const ball3 = create("green", 3, 2);

    update(ball1, 10, 20);
    update(ball2, 100, 150);
    update(ball3, 200, 250);
  

