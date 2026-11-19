function delay(ms) {
    if (!Number.isFinite(ms) || ms < 0) {
        return Promise.reject(
            new Error("Invalid delay value")
        )
    }

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, ms)
    })
}

async function main() {
    console.log("Start")
    await delay(2000);
    console.log("End")
}

main();