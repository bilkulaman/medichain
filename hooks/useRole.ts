import { useWallet } from "@/context/WalletContext";
import { ROLE } from "@/lib/contractConfig";

export function useRole() {
  const { role } = useWallet();
  return {
    role,
    isPatient: role === ROLE.PATIENT,
    isDoctor: role === ROLE.DOCTOR,
    isHospital: role === ROLE.HOSPITAL,
    isNone: role === ROLE.NONE,
  };
}
