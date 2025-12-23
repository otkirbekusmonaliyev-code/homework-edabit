// =======================>>>>>>>>> 1
// Add up the Numbers from a Single Number

// function addUp(num) {
//     let result = 0

// 	for(let i = 1; i <= num; i ++){
//         result = result + i
//     }
//     return result

// }
// console.log(addUp(4), 10)
// console.log(addUp(13), 91)
// console.log(addUp(600), 180300)
// console.log(addUp(392), 77028)
// console.log(addUp(53), 1431)
// console.log(addUp(897), 402753)
// console.log(addUp(23), 276)
// console.log(addUp(1000), 500500)
// console.log(addUp(738), 272691)
// console.log(addUp(100), 5050)
// console.log(addUp(925), 428275)
// console.log(addUp(1), 1)
// console.log(addUp(999), 499500)
// console.log(addUp(175), 15400)
// console.log(addUp(111), 6216)

// =======================>>>>>>>>> 2
// Matchstick Houses

// function matchHouses(step) {
// 	if(step){
//         return (step * 6 - step) + step / step
//     }else{
//         return 0
//     }
// }

// console.log(matchHouses(1), 6)
// console.log(matchHouses(0), 0)
// console.log(matchHouses(17), 86)
// console.log(matchHouses(36), 181)
// console.log(matchHouses(15), 76)
// console.log(matchHouses(99), 496)
// console.log(matchHouses(3), 16)
// console.log(matchHouses(87), 436)

// =======================>>>>>>>>> 3
// Find the Smallest and Biggest Numbers

// function minMax(arr) {
//     let minArr = []
//     let maxArr = []

// 	for(let num of arr){
//         maxArr = Math.max(...arr)
//     }

// 	for(let num of arr){
//         minArr = Math.min(...arr)
//     }

//     return { minArr, maxArr }
// }

// console.log(minMax([14, 35, 6, 1, 34, 54]), [1, 54])
// console.log(minMax([1.346, 1.6532, 1.8734, 1.8723]), [1.346, 1.8734])
// console.log(minMax([0.432, 0.874, 0.523, 0.984, 0.327, 0.2345]), [0.2345, 0.984])
// console.log(minMax([13, 72, 98, 43, 24, 65, 31]), [13, 98])
// console.log(minMax([-54, -23, -54, -21]), [-54, -21])
// console.log(minMax([-0.473, -0.6834, -0.1287, 0.5632]), [-0.6834, 0.5632])
// console.log(minMax([0, 0, 0, 0]), [0, 0])


// =======================>>>>>>>>> 4
// Which Function Returns the Larger Number?

// function whichIsLarger(f, g) {
// 	if(f() > g()){
//         return "f"
//     }else if(f() < g()){
//         return 'g'
//     }else if(f() === g()){
//         return 'neither'
//     }else{
//         return 'why'
//     }
// }

// console.log(whichIsLarger(()=>5, ()=>10),'g')
// console.log(whichIsLarger(()=>10, ()=>5),'f')
// console.log(whichIsLarger(()=>25, ()=>25),'neither')
// console.log(whichIsLarger(()=>-100, ()=>-100),'neither')
// console.log(whichIsLarger(()=>-100, ()=>0),'g')
// console.log(whichIsLarger(()=>505050, ()=>5050),'f')
// console.log(whichIsLarger(()=>100, ()=>1000),'g')
