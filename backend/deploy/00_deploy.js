require("hardhat-deploy")
require("hardhat-deploy-ethers")

const FILECOIN_RPC_URL = process.env.FILECOIN_RPC_URL || "https://api.calibration.node.glif.io/rpc/v1"

async function callRpc(method, params) {
    const response = await fetch(FILECOIN_RPC_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", method, params, id: 1 }),
    })
    if (!response.ok) throw new Error(`Filecoin RPC failed: ${response.status}`)
    const payload = await response.json()
    if (payload.error) throw new Error(payload.error.message || "Filecoin RPC error")
    return payload.result
}

module.exports = async ({ deployments, getNamedAccounts }) => {
    const { deploy } = deployments
    const { deployer } = await getNamedAccounts()
    const priorityFee = await callRpc("eth_maxPriorityFeePerGas", [])

    await deploy("CureDao", {
        from: deployer,
        args: [],
        maxPriorityFeePerGas: priorityFee,
        log: true,
    })

    await deploy("MinerAPI", {
        from: deployer,
        args: [0x0000001],
        maxPriorityFeePerGas: priorityFee,
        log: true,
    })

    await deploy("MarketAPI", {
        from: deployer,
        args: [],
        maxPriorityFeePerGas: priorityFee,
        log: true,
    })
}

module.exports.tags = ["CureDao", "MinerAPI", "MarketAPI"]
