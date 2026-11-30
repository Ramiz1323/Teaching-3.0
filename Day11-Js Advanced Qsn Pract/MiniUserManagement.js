const user = {
    id: 1,
    name: "Ramiz",
    email: "ramiz@example.com",
    age: 20,
    role: "student",
    active: true
}

function createUserManager() {
    let users = [];

    function validateUser(user) {
        const errors = [];

        if (!Number.isInteger(user.id) || user.id <= 0) {
            errors.push("Invalid user ID");
        }

        if (
            typeof user.name !== "string" ||
            user.name.trim() === ""
        ) {
            errors.push("Name is required")
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            typeof user.email !== "string" ||
            !emailPattern.test(user.email)
        ) {
            errors.push("Invalid email");
        }

        if (
            !Number.isInteger(user.age) ||
            user.age < 18
        ) {
            errors.push("Age must be at least 18")
        }

        if (typeof user.active !== "boolean") {
            errors.push("Active must be a boolean")
        }

        return errors;
    }

    function response(success, message, data = null) {
        return {
            success,
            message,
            data
        }
    }

    return {
        addUser(user) {
            if (!user ||
                typeof user !== "object" ||
                Array.isArray(user)
            ) {
                return response(false, "Invalid user object");
            }

            const errors = validateUser(user);

            if (errors.length > 0) {
                return response(false, "Validation Failed", errors);
            }

            if (users.some(item => item.id === user.id)) {
                return response(false, "User ID already exists");
            }

            if (users.some(item => item.email.toLowerCase() === user.email.toLowerCase())) {
                return response(false, "Email already exists");
            }

            users.push({ ...user });
            return response(true, "User added successfully", { ...user });
        },

        getUser(id) {
            const user = users.find(item => item.id === id);

            if (!user) {
                return response(false, "User not found");
            }

            return response(true, "User found", { ...user });
        },

        deleteUser(id) {
            if (!id || typeof 'id' !== 'number' || Number.isInteger(id)) {
                response(false, "User id was invalid");
            }

            const user = users.find(item => item.id === id)

            if (!user) {
                return response(false, "No user was found", ...users);
            }

            users = users.filter(item => item.id !== id)

            return response(true, "Deleted Succesfully")
        },

        getAllUsers() {
            return users.map(user => ({ ...user }))
        },

        getActiveUsers() {
            return users.filter(item => item.active).map(user => ({ ...user }));
        },

        getUsersByRoles(role) {
            return users.filter(item => item.role === role).map(user => ({ ...user }));
        },

        searchUsers(query) {
            if (typeof query !== "string") {
                return [];
            }

            const searchTerm = query.trim().toLowerCase();
            return users.filter(user => {
                return (
                    user.name.toLowerCase().includes(searchTerm) ||
                    user.email.toLowerCase().includes(searchTerm)
                );
            }).map(user => ({ ...user }))
        },

        getUserStatistics() {
            const totalUsers = users.length;

            const activeUsers = users.filter(user => user.active).length;

            const inactiveUsers = totalUsers - activeUsers;

            const roleStatistics = users.reduce((result, user) => {
                result[user.role] = (result[user.role] || 0) + 1;
                return result;
            }, {}
            );

            return {
                totalUsers,
                activeUsers,
                inactiveUsers,
                roleStatistics
            };
        }
    };
}

const userManager = createUserManager();

console.log(userManager.addUser(user));
console.log(userManager.getUser(2));

console.log(userManager.searchUsers("ramiz"));

console.log(userManager.getUserStatistics());
