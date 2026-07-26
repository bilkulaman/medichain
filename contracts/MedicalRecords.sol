// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title MedicalRecords
/// @notice Minimal on-chain registry for patient metadata + IPFS record pointers.
contract MedicalRecords {
    enum Role { None, Patient, Doctor, Hospital }

    struct Patient {
        address wallet;
        string name;
        uint8 age;
        string gender;
        string bloodGroup;
        string allergies;
        string emergencyContact;
        address doctor;
        address hospital;
        uint256 createdAt;
        bool exists;
    }

    struct Record {
        string cid;          // IPFS content hash
        string recordType;   // prescription | report | scan | diagnosis
        address uploadedBy;
        uint256 timestamp;
    }

    address public owner;

    mapping(address => Role) public roles;
    mapping(address => Patient) public patients;
    mapping(address => Record[]) public records;
    address[] public patientList;

    event PatientRegistered(address indexed patient, address indexed hospital);
    event DoctorAssigned(address indexed patient, address indexed doctor);
    event HospitalAssigned(address indexed patient, address indexed hospital);
    event RecordAdded(address indexed patient, string cid, string recordType);
    event RoleGranted(address indexed user, Role role);
    event RoleRevoked(address indexed user);

    modifier onlyOwner() {
        require(msg.sender == owner, "not owner");
        _;
    }

    modifier onlyRole(Role r) {
        require(roles[msg.sender] == r, "wrong role");
        _;
    }

    modifier onlyHospitalOrDoctor() {
        require(
            roles[msg.sender] == Role.Hospital || roles[msg.sender] == Role.Doctor,
            "not authorized"
        );
        _;
    }

    constructor() {
        owner = msg.sender;
        roles[msg.sender] = Role.Hospital;
    }

    // ---------- Role management ----------

    function grantRole(address user, Role role) external onlyOwner {
        roles[user] = role;
        emit RoleGranted(user, role);
    }

    function revokeRole(address user) external onlyOwner {
        roles[user] = Role.None;
        emit RoleRevoked(user);
    }

    function getRole(address user) external view returns (Role) {
        return roles[user];
    }

    // ---------- Patient management ----------

    function registerPatient(
        address wallet,
        string calldata name,
        uint8 age,
        string calldata gender,
        string calldata bloodGroup,
        string calldata allergies,
        string calldata emergencyContact
    ) external onlyRole(Role.Hospital) {
        require(!patients[wallet].exists, "already registered");

        patients[wallet] = Patient({
            wallet: wallet,
            name: name,
            age: age,
            gender: gender,
            bloodGroup: bloodGroup,
            allergies: allergies,
            emergencyContact: emergencyContact,
            doctor: address(0),
            hospital: msg.sender,
            createdAt: block.timestamp,
            exists: true
        });

        if (roles[wallet] == Role.None) {
            roles[wallet] = Role.Patient;
        }

        patientList.push(wallet);
        emit PatientRegistered(wallet, msg.sender);
    }

    function assignDoctor(address patientWallet, address doctorWallet)
        external
        onlyRole(Role.Hospital)
    {
        require(patients[patientWallet].exists, "patient not found");
        patients[patientWallet].doctor = doctorWallet;
        if (roles[doctorWallet] == Role.None) {
            roles[doctorWallet] = Role.Doctor;
        }
        emit DoctorAssigned(patientWallet, doctorWallet);
    }

    function assignHospital(address patientWallet, address hospitalWallet)
        external
        onlyRole(Role.Hospital)
    {
        require(patients[patientWallet].exists, "patient not found");
        patients[patientWallet].hospital = hospitalWallet;
        emit HospitalAssigned(patientWallet, hospitalWallet);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        owner = newOwner;
    }

    // ---------- Records ----------

    function addMedicalRecord(
        address patientWallet,
        string calldata cid,
        string calldata recordType
    ) external onlyHospitalOrDoctor {
        require(patients[patientWallet].exists, "patient not found");

        records[patientWallet].push(
            Record({
                cid: cid,
                recordType: recordType,
                uploadedBy: msg.sender,
                timestamp: block.timestamp
            })
        );

        emit RecordAdded(patientWallet, cid, recordType);
    }

    // ---------- Views ----------

    function getPatient(address wallet) external view returns (Patient memory) {
        require(patients[wallet].exists, "patient not found");
        return patients[wallet];
    }

    function getPatientRecords(address wallet) external view returns (Record[] memory) {
        return records[wallet];
    }

    function getAllPatients() external view returns (address[] memory) {
        return patientList;
    }

    function patientCount() external view returns (uint256) {
        return patientList.length;
    }
}
