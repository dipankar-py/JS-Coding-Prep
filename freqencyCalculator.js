let sentnce = "A quick brown fox jumps over the lazy dog"

function feqCalc(sentnce) {
  let msgLwr = sentnce.toLowerCase();
  let freqObj = {};
  for (let i = 0; i < msgLwr.length; i++) {
    if (msgLwr[i] != ' ') {
      if (Object.keys(freqObj).includes(msgLwr[i])) {
        freqObj[msgLwr[i]] += 1;
      } else {
        freqObj[msgLwr[i]] = 1;
      }
    }
  }
  // console.log(JSON.stringify(freqObj));
  console.log(JSON.stringify(freqObj));
}

feqCalc(sentnce)