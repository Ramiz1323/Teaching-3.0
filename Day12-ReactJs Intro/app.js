
const rand = {
    name: "disha",
    rate: 800
}

const maid = {
    name: "rishav",
    rate: 0
}

const user1 = {
    id: 1,
    name: "Ramiz",
    age: 20,
    address: {
        number: 24,
        place: "kalighat",
        gf: 1
    }
}

const user2 = {
    id: 2,
    name: "Srijan",
    age: 21,
    address: {
        number: 108,
        place: "sonagachi",
        gf: 2,
        profession: "rand",
        friend: user1
    }
}

//Default export
export default user1

//Named Export 
export {
    maid, rand, user2
}