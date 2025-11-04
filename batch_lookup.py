#!/usr/bin/env python3
"""
Batch Phone Number Location Lookup
Process multiple phone numbers from a file or list
"""

import csv
import json
from phone_locator import get_phone_location
import sys


def lookup_from_file(input_file, output_file=None, output_format='json'):
    """
    Lookup phone numbers from a file.
    
    Args:
        input_file (str): Path to input file (one phone number per line)
        output_file (str): Path to output file (optional)
        output_format (str): Output format - 'json' or 'csv'
    """
    results = []
    
    try:
        with open(input_file, 'r') as f:
            phone_numbers = [line.strip() for line in f if line.strip()]
        
        print(f"\n📋 Processing {len(phone_numbers)} phone numbers...\n")
        
        for i, phone_number in enumerate(phone_numbers, 1):
            print(f"[{i}/{len(phone_numbers)}] Looking up {phone_number}...")
            info = get_phone_location(phone_number)
            results.append(info)
        
        # Save results if output file specified
        if output_file:
            if output_format == 'json':
                with open(output_file, 'w') as f:
                    json.dump(results, f, indent=2)
                print(f"\n✅ Results saved to {output_file} (JSON format)")
            
            elif output_format == 'csv':
                with open(output_file, 'w', newline='') as f:
                    if results:
                        fieldnames = results[0].keys()
                        writer = csv.DictWriter(f, fieldnames=fieldnames)
                        writer.writeheader()
                        for result in results:
                            # Convert lists to strings for CSV
                            row = result.copy()
                            if 'timezones' in row and isinstance(row['timezones'], list):
                                row['timezones'] = ', '.join(row['timezones'])
                            writer.writerow(row)
                print(f"\n✅ Results saved to {output_file} (CSV format)")
        
        # Print summary
        print("\n" + "="*60)
        print("SUMMARY")
        print("="*60)
        valid_count = sum(1 for r in results if r.get('valid', False))
        invalid_count = len(results) - valid_count
        print(f"Total numbers processed: {len(results)}")
        print(f"Valid numbers:           {valid_count}")
        print(f"Invalid numbers:         {invalid_count}")
        print("="*60 + "\n")
        
        return results
        
    except FileNotFoundError:
        print(f"\n❌ Error: File '{input_file}' not found")
        return []
    except Exception as e:
        print(f"\n❌ Error: {str(e)}")
        return []


def main():
    """Main function for batch lookup."""
    if len(sys.argv) < 2:
        print("\n📋 Batch Phone Number Location Lookup")
        print("-" * 60)
        print("\nUsage:")
        print("  python batch_lookup.py <input_file> [output_file] [format]")
        print("\nArguments:")
        print("  input_file   - Text file with one phone number per line")
        print("  output_file  - Optional output file for results")
        print("  format       - Output format: 'json' or 'csv' (default: json)")
        print("\nExample:")
        print("  python batch_lookup.py numbers.txt results.json json")
        print("  python batch_lookup.py numbers.txt results.csv csv\n")
        return
    
    input_file = sys.argv[1]
    output_file = sys.argv[2] if len(sys.argv) > 2 else None
    output_format = sys.argv[3] if len(sys.argv) > 3 else 'json'
    
    lookup_from_file(input_file, output_file, output_format)


if __name__ == "__main__":
    main()
