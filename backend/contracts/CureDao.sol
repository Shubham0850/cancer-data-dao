// SPDX-License-Identifier: MIT
pragma solidity 0.8.17;

import "./interfaces/IMedusa.sol";

contract CureDao {
    address private constant TREASURY = 0xC3A3362DC30588a027767063459dC533Dc4A421a;
    address private constant MEDUSA = 0xDbf5B82C9b3Cd8291878b4d355368ab6e32b9A14;

    mapping(address => bool) private whitelistedAddresses;
    address public immutable owner;

    event WhitelistUpdated(address indexed account, bool allowed);
    event ListingCreated(uint256 indexed cipherId, address indexed creator, uint256 price);
    event DataPurchased(uint256 indexed cipherId, address indexed buyer, uint256 value);
    event NativeWithdrawn(address indexed recipient, uint256 amount);

    modifier onlyOwner() {
        require(msg.sender == owner, "CureDao: Not owner");
        _;
    }

    modifier isWhitelisted() {
        require(whitelistedAddresses[msg.sender], "CureDao: Address not whitelisted");
        _;
    }

    constructor() {
        owner = msg.sender;
        whitelistedAddresses[msg.sender] = true;
        emit WhitelistUpdated(msg.sender, true);
    }

    function addData(
        uint256[] memory cipher,
        string memory name,
        string memory description,
        uint256 price,
        string memory uri
    ) external isWhitelisted returns (uint256 cipherId) {
        require(price > 0, "CureDao: Invalid price");
        cipherId = IMedusa(MEDUSA).createListing(cipher, name, description, price, uri);
        emit ListingCreated(cipherId, msg.sender, price);
    }

    function buyData(uint256 cipherId, uint256[] memory buyerPublicKey) external payable {
        IMedusa(MEDUSA).buyListing{value: msg.value}(cipherId, buyerPublicKey);
        emit DataPurchased(cipherId, msg.sender, msg.value);
    }

    function withdrawPayments() external onlyOwner {
        IMedusa(MEDUSA).withdrawPayments(TREASURY);
    }

    function addWhitelistAddress(address newAddress) external onlyOwner {
        require(newAddress != address(0), "CureDao: Invalid address");
        whitelistedAddresses[newAddress] = true;
        emit WhitelistUpdated(newAddress, true);
    }

    function removeWhitelistAddress(address account) external onlyOwner {
        whitelistedAddresses[account] = false;
        emit WhitelistUpdated(account, false);
    }

    function getIsWhiteListed(address _address) external view returns (bool _isWhitelisted) {
        _isWhitelisted = whitelistedAddresses[_address];
    }

    function getListing(uint256 cipherId)
        external
        view
        returns (
            address seller,
            uint256 price,
            string memory uri
        )
    {
        return IMedusa(MEDUSA).listings(cipherId);
    }

    function withdrawNative() external onlyOwner {
        uint256 amount = address(this).balance;
        (bool success, ) = payable(TREASURY).call{value: amount}("");
        require(success, "CureDao: Withdraw failed");
        emit NativeWithdrawn(TREASURY, amount);
    }

    receive() external payable {}
}
