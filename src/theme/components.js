const components = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        paddingInline: 24,
        paddingBlock: 10
      }
    }
  },

  MuiPaper: {
    styleOverrides: {
      root: {
        backgroundImage: "none",
        borderRadius: 16
      }
    }
  },

  MuiDrawer: {
    styleOverrides: {
      paper: {
        borderRadius: 0
      }
    }
  },

  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 20,
        backgroundImage: "none"
      }
    }
  },

  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 30
      }
    }
  },

  MuiTextField: {
    defaultProps: {
      fullWidth: true,
      variant: "outlined"
    }
  }
};

export default components;