// section E 12

function result(mark1, mark2, mark3) {
  let average = (mark1 + mark2 + mark3) / 3;
  if (average >= 50) {
    console.log("Pass");
  } else {
    console.log("Fail");
  }
}

result(60, 55, 40);

// section E 13

function colors(red, green, blue) {
  let sum = red + green + blue;

  if (sum > 400) {
    return "Bright";
  } else {
    return "Dark";
  }
}
console.log(colors(500, 550, 500));

// section E 14

function products(prices) {
  let total = prices[0] + prices[1] + prices[2];

  if (total > 500) {
    console.log("Expensive");
  } else {
    console.log("Affordable");
  }
}
products([200, 150, 180]);

// section E 15


// section D 9 

function numbers(a, b) {
  return a + b;
}
console.log(numbers(5, 10)); 

// section D 10

function number(num) {
    if (num % 2 == 0) {
        return "even"
    } else {
        return "odd"
    }
}
console.log(number(6))

// section D 11

function number(num) {
  if (num > 10) {
    return "Positive";
  } else if (num < 10) {
    return "Negative";
  } else {
    return "Zero";
  }
}
console.log(number(10));

// section C 6

var colors = ["black"]

colors.push("white")
colors.unshift("red")

console.log(colors)

// section C 7

// function number(arr) {
//   let smallest = arr[0];

//   if (arr[1] < smallest) {
//     smallest = arr[1];
//   }
//   if (arr[2] < smallest) {
//     smallest = arr[2];
//   }

//   console.log("Smallest number is:", smallest);
// }

// section C 8

let fruits = ["apple", "banana", "orange"];

if (fruits[1] === "banana") {
  console.log("Found Banana");
} else {
  console.log("No Banana");
}

// section B 4
