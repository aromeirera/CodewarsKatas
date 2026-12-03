// The marketing team is spending way too much time typing in hashtags.
// Let's help them with our own Hashtag Generator!

// Here's the deal:

// It must start with a hashtag (#).
// All words must have their first letter capitalized, and remaining letters lowercased.
// If the final result is longer than 140 chars it must return false.
// If the input or the result is an empty string it must return false.
function generateHashtag(str) {
  str = str.trim();
  if (str.length === 0) {
    return false;
  }
  let strings = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === " " && str[i + 1] !== " ") {
      strings += str[i + 1].toUpperCase();
    } else if (i === 0 && str[i] !== " ") {
      strings += str[i].toUpperCase();
    } else if (str[i] !== " " && str[i - 1] !== " ") {
      strings += str[i].toLowerCase();
    }
  }
  let result = "#" + strings;
  if (result.length > 140) {
    return false;
  } else {
    return result;
  }
}
console.log(generateHashtag(""));
console.log(generateHashtag("Do We have A Hashtag"));
console.log(generateHashtag("Codewars"));
console.log(generateHashtag("Codewars Is Nice"));
console.log(generateHashtag("Codewars is nice"));
console.log(generateHashtag("code wars"));
console.log(
  generateHashtag(
    "Looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong Cat"
  )
);
