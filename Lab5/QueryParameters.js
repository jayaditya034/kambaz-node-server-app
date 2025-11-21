export default function QueryParameters(app) {
  const calculator = (req, res) => {
    const { a, b, operation } = req.query; // retrieve a, b, and operation
    let result = 0;

    switch (operation) {
      case "add":
        result = parseInt(a, 10) + parseInt(b, 10);
        break;
      case "subtract":
        result = parseInt(a, 10) - parseInt(b, 10);
        break;
      case "multiply":
        result = parseInt(a, 10) * parseInt(b, 10);
        break;
      case "divide": {
        const denominator = parseInt(b, 10);
        if (denominator === 0) {
          res.status(400).send("Cannot divide by zero");
          return;
        }
        result = parseInt(a, 10) / denominator;
        break;
      }
      default:
        result = "Invalid operation";
        break;
    }

    res.send(result.toString());
  };

  app.get("/lab5/calculator", calculator);
}
