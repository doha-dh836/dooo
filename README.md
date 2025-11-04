# Phone Number Location Lookup Tool 📱🌍

A Python-based tool to extract location information from phone numbers, including country, region, carrier, timezone, and number type.

## Features

- ✅ Extract country and region from phone numbers
- ✅ Identify carrier/operator information
- ✅ Determine timezone(s) for the phone number
- ✅ Validate phone number format
- ✅ Support for international phone numbers
- ✅ Batch processing from files
- ✅ Multiple output formats (JSON, CSV)
- ✅ Interactive and command-line modes

## Installation

1. Install Python 3.6 or higher
2. Install required dependencies:

```bash
pip install -r requirements.txt
```

## Usage

### Interactive Mode

Run the tool without arguments for interactive mode:

```bash
python phone_locator.py
```

Then enter phone numbers in international format (e.g., `+1234567890`).

### Command Line Mode

Lookup a single phone number:

```bash
python phone_locator.py +14155552671
python phone_locator.py +442071838750
python phone_locator.py +919876543210
```

### Example Usage

Run the example script to see lookups for various countries:

```bash
python example_usage.py
```

### Batch Processing

Process multiple phone numbers from a file:

```bash
# Create a file with phone numbers (one per line)
echo "+14155552671" > numbers.txt
echo "+442071838750" >> numbers.txt
echo "+919876543210" >> numbers.txt

# Process and save as JSON
python batch_lookup.py numbers.txt results.json json

# Process and save as CSV
python batch_lookup.py numbers.txt results.csv csv
```

## Information Extracted

For each phone number, the tool provides:

- **Validity**: Whether the number is valid
- **Country Code**: International dialing code
- **National Number**: Number without country code
- **Location**: Country and region information
- **Carrier**: Mobile carrier or operator name
- **Number Type**: Mobile, Fixed Line, VoIP, etc.
- **Timezones**: Associated timezone(s)
- **Formatted Numbers**: International and E164 formats

## Example Output

```
============================================================
📱 PHONE NUMBER LOCATION INFORMATION
============================================================
Phone Number:        +14155552671
Valid:               ✓ Yes
Country Code:        +1
National Number:     4155552671
Location:            California
Carrier:             Unknown
Number Type:         Fixed Line or Mobile
Timezones:           America/Los_Angeles

Formatted Numbers:
  International:     +1 415-555-2671
  E164:              +14155552671
============================================================
```

## Phone Number Format

Phone numbers should be provided in international format:
- Start with `+` followed by country code
- Example: `+1234567890` (USA), `+442071838750` (UK)

If you omit the `+`, the tool will add it automatically.

## Limitations

- **Location Accuracy**: The tool provides country and region-level location based on the phone number prefix. It does NOT provide:
  - Exact GPS coordinates
  - Street address
  - Real-time location tracking
  - Current location of the phone owner

- **Carrier Information**: Carrier data may be limited or unavailable for some numbers, especially VoIP or virtual numbers.

- **Privacy**: This tool only uses publicly available phone number metadata. It does not access any private information or track individuals.

## Use Cases

- Validate phone number formats
- Identify country/region of phone numbers
- Determine appropriate timezone for calls
- Verify carrier information
- Batch process phone number databases
- Format phone numbers consistently

## Legal & Ethical Notice

⚠️ **Important**: This tool is for legitimate purposes only:
- Phone number validation and formatting
- Business contact verification
- Timezone determination for international calls
- Data cleaning and standardization

**DO NOT use this tool for**:
- Stalking or harassment
- Unauthorized tracking
- Privacy violations
- Any illegal activities

Always respect privacy laws and regulations in your jurisdiction.

## Technical Details

The tool uses the `phonenumbers` library, which is based on Google's libphonenumber library. It contains metadata about phone number formats, carriers, and regions for countries worldwide.

## License

See LICENSE file for details.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.
