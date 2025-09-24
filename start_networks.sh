#!/bin/bash

set -e
pref="localhost_"
suffix="_http"

declare -A ports
ports["ethereum"]="8545"
ports["polygon"]="8546"
ports["optimism"]="8547"
ports["arbitrum"]="8548"
ports["base"]="8549"

addr=$(ip route get 1.1.1.1 | grep -oP 'src \K(\d+(\.\d+){3})')  # Local IP.
for network in "${!ports[@]}"; do
  mkdir -p logs  # Ensure the logs directory exists.
  chain="$pref$network"
  port="${ports[$network]}"
  logfile="./logs/${network}.log"
  echo "Starting $network network on http://$addr:$port..."

  gnome-terminal --tab --title="$network" -- bash -c \
      "npx hardhat node --hostname 0.0.0.0 --port $port --network $chain 2>&1 \
      | tee \"$logfile\"; exec bash"
done

echo "Waiting for networks to become ready..."
sleep 5  # seconds.

# Deploy contracts to each network.
for network in "${!ports[@]}"; do
  chain="$pref$network$suffix"
  echo -e "\nDeploying contracts to $network..."

  script="./scripts/deploy${network^}Tokens.ts"
  logfile="./logs/tokens_$network.log"
  npx hardhat run "$script" --network $chain | tee "$logfile"

  script="./scripts/deployContracts.ts"
  logfile="./logs/contracts_$network_name.log"
  npx hardhat run "$script" --network $chain | tee "$logfile"
done
