# Setup Instructions

## Prerequisites

This tool requires Python 3.6+ and the `phonenumbers` library.

## Installation Options

### Option 1: Using pip (Recommended)

```bash
pip install phonenumbers
# or
pip3 install phonenumbers
# or
python3 -m pip install phonenumbers
```

### Option 2: Using system package manager

**Ubuntu/Debian:**
```bash
sudo apt-get update
sudo apt-get install python3-pip
pip3 install phonenumbers
```

**Fedora/RHEL:**
```bash
sudo dnf install python3-pip
pip3 install phonenumbers
```

**macOS:**
```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Python and pip
brew install python3
pip3 install phonenumbers
```

### Option 3: Manual Installation

If pip is not available, you can download and install manually:

```bash
# Download the library
wget https://files.pythonhosted.org/packages/source/p/phonenumbers/phonenumbers-8.13.26.tar.gz
tar -xzf phonenumbers-8.13.26.tar.gz
cd phonenumbers-8.13.26
python3 setup.py install --user
```

## Verification

Test if the library is installed correctly:

```bash
python3 -c "import phonenumbers; print('✅ phonenumbers library installed successfully')"
```

## Quick Start

Once installed, run:

```bash
# Interactive mode
python3 phone_locator.py

# Single lookup
python3 phone_locator.py +14155552671

# Examples
python3 example_usage.py

# Batch processing
python3 batch_lookup.py sample_numbers.txt results.json
```

## Troubleshooting

### "No module named 'phonenumbers'"

The library is not installed. Follow the installation steps above.

### "pip: command not found"

Install pip first:
- Ubuntu/Debian: `sudo apt-get install python3-pip`
- Fedora/RHEL: `sudo dnf install python3-pip`
- macOS: `brew install python3`

### Permission Denied

Try installing for your user only:
```bash
pip3 install --user phonenumbers
```

Or use sudo (not recommended):
```bash
sudo pip3 install phonenumbers
```
