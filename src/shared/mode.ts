// Unset keeps the original wallet-only site. Once passkeys launch, explicitly
// choosing wallet keeps returning passkey founders able to reach their saves.
export const PASSKEY_FIRST = import.meta.env.VITE_FATE_MODE === 'passkey'
export const RETURNING_PASSKEY = import.meta.env.VITE_FATE_MODE === 'wallet'
