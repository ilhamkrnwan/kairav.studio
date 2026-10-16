export const useFloatingDock = () => {
  const isDockOpen = useState<boolean>('isDockOpen', () => false)

  const toggleDock = () => {
    isDockOpen.value = !isDockOpen.value
  }

  const closeDock = () => {
    isDockOpen.value = false
  }

  return { isDockOpen, toggleDock, closeDock }
}
