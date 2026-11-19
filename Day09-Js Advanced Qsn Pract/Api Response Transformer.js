const response = {
    status: 200,
    data: {
        users: [
            {
                id: 1,
                firstName: "Amit",
                lastName: "Sharma",
                age: 22
            },
            {
                id: 2,
                firstName: "Priya",
                lastName: "Das",
                age: 25
            }
        ]
    }
};

function transformUsers(response) {
    if (
        !response ||
        response.status !== 200 ||
        !response.data ||
        !Array.isArray(response.data.users)
    ) {
        throw new Error("Invalid API Response")
    }

    return response.data.users.map(user => {
        if (
            !user ||
            !Number.isFinite(user.id) ||
            typeof user.firstName !== "string" ||
            typeof user.lastName !== "string" ||
            !Number.isFinite(user.age) ||
            user.age < 0
        ) {
            throw new Error("Invalid user data")
        }

        const fullName = `${user.firstName} ${user.lastName}`;
        const category = user.age < 23 ? "Junior" : "Senior";

        return {
            id: user.id,
            fullName: fullName,
            age: user.age,
            category: category
        }
    })
}

const users = transformUsers(response);

console.log(users);
