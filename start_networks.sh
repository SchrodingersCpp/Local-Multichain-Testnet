#!/bin/bash

set -e

# Define networks and their configurations in associative arrays.
pref="localhost_"
declare -A network_configs
network_configs["${pref}ethereum"]="--port 8545 --chain-id 1031337"
network_configs["${pref}polygon"]="--port 8546 --chain-id 1000137"
network_configs["${pref}optimism"]="--port 8547 --chain-id 1000010"
network_configs["${pref}arbitrum"]="--port 8548 --chain-id 1042161"
network_configs["${pref}base"]="--port 8549 --chain-id 1008453"

addr=$(ip route get 1.1.1.1 | grep -oP 'src \K(\d+(\.\d+){3})')  # Local IP.

# Start the Anvil instances in separate tabs and tee their output to log files.
for network_name in "${!network_configs[@]}"; do
  mkdir -p logs  # Ensure the logs directory exists.
  echo "Starting Anvil for $network_name..."

  title="${network_name#$pref}"
  netconfig="${network_configs[$network_name]}"
  logfile="./logs/${network_name}.log"
  gnome-terminal --tab --title="$title" -- bash -c \
      "anvil --host 0.0.0.0 $netconfig 2>&1 | tee \"$logfile\"; exec bash"

  port=$(echo "$netconfig" | grep -oP '(?<=--port )\d+')
  chain_id=$(echo "$netconfig" | grep -oP '(?<=--chain-id )\d+')
  echo "URL: http://${addr}:${port}"
  echo -e "Chain ID: ${chain_id}\n"
done

# Wait for all Anvil instances to start and initialize.
echo -e "Waiting for networks to become ready..."
sleep 5  # seconds.

# Deploy contracts to each network.
for network_name in "${!network_configs[@]}"; do
  echo -e "\nDeploying contracts to $network_name..."

  fname=${network_name#$pref}
  script="./scripts/deploy${fname^}Tokens.js"
  logfile="./logs/tokens_$network_name.log"
  npx hardhat run "$script" --network "$network_name" | tee "$logfile"

  script="./scripts/deployContracts.js"
  logfile="./logs/contracts_$network_name.log"
  npx hardhat run "$script" --network "$network_name" | tee "$logfile"
done
