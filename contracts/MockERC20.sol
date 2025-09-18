// SPDX-License-Identifier: MIT

pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

import "hardhat/console.sol";

contract MockERC20 is ERC20 {
  uint8 private _customDecimals;

  event FallbackCalled(bytes data);

  constructor(string memory name_, string memory symbol_, uint8 decimals_)
      ERC20(name_, symbol_) {
    _customDecimals = decimals_;
    _mint(msg.sender, 1_000_000_000 * (10**uint256(decimals_)));
  }

  function decimals() public view override returns (uint8) {
    return _customDecimals;
  }

  function mint(address to, uint256 amount) public {
    _mint(to, amount);
  }

  function bytesToASCIIString(bytes memory data)
      internal pure returns (string memory) {
    bytes memory alphabet = "0123456789abcdef";
    bytes memory str = new bytes(data.length * 2);
    for (uint i = 0; i < data.length; ++i) {
      str[i * 2] = alphabet[uint(uint8(data[i] >> 4))];
      str[i * 2 + 1] = alphabet[uint(uint8(data[i] & 0x0f))];
    }
    return string(str);
  }

  fallback() external {
    string memory dataAsString = bytesToASCIIString(msg.data);
    console.log('Token fallback() called:');
    console.log(dataAsString);
    emit FallbackCalled(msg.data);
  }
}
