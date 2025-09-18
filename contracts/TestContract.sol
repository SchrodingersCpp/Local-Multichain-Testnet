// SPDX-License-Identifier: MIT

pragma solidity ^0.8.0;

contract TestContract {
  uint256 private num = 1024;

  function setNumber(uint256 newNum) external {
    num = newNum;
  }

  function getNumber() external view returns (uint256) {
    return num;
  }
}
