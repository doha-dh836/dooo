#!/usr/bin/env python3
"""
Phone Number Location Lookup Tool
Extracts location information from phone numbers including country, region, carrier, and timezone.
"""

import phonenumbers
from phonenumbers import geocoder, carrier, timezone
import sys


def get_phone_location(phone_number):
    """
    Get location information for a given phone number.
    
    Args:
        phone_number (str): Phone number in international format (e.g., +1234567890)
    
    Returns:
        dict: Dictionary containing location information
    """
    try:
        # Parse the phone number
        parsed_number = phonenumbers.parse(phone_number, None)
        
        # Check if the number is valid
        if not phonenumbers.is_valid_number(parsed_number):
            return {
                "error": "Invalid phone number",
                "valid": False
            }
        
        # Get location information
        country = geocoder.description_for_number(parsed_number, "en")
        carrier_name = carrier.name_for_number(parsed_number, "en")
        timezones = timezone.time_zones_for_number(parsed_number)
        country_code = parsed_number.country_code
        national_number = parsed_number.national_number
        
        # Get number type
        number_type = phonenumbers.number_type(parsed_number)
        type_mapping = {
            0: "Fixed Line",
            1: "Mobile",
            2: "Fixed Line or Mobile",
            3: "Toll Free",
            4: "Premium Rate",
            5: "Shared Cost",
            6: "VoIP",
            7: "Personal Number",
            8: "Pager",
            9: "UAN (Universal Access Number)",
            10: "Voicemail",
            -1: "Unknown"
        }
        number_type_str = type_mapping.get(number_type, "Unknown")
        
        return {
            "valid": True,
            "phone_number": phone_number,
            "country_code": f"+{country_code}",
            "national_number": national_number,
            "location": country if country else "Unknown",
            "carrier": carrier_name if carrier_name else "Unknown",
            "timezones": list(timezones) if timezones else ["Unknown"],
            "number_type": number_type_str,
            "international_format": phonenumbers.format_number(parsed_number, phonenumbers.PhoneNumberFormat.INTERNATIONAL),
            "e164_format": phonenumbers.format_number(parsed_number, phonenumbers.PhoneNumberFormat.E164)
        }
        
    except phonenumbers.NumberParseException as e:
        return {
            "error": f"Failed to parse phone number: {str(e)}",
            "valid": False
        }
    except Exception as e:
        return {
            "error": f"An error occurred: {str(e)}",
            "valid": False
        }


def print_location_info(info):
    """Print location information in a formatted way."""
    if not info.get("valid", False):
        print(f"\n❌ Error: {info.get('error', 'Unknown error')}")
        return
    
    print("\n" + "="*60)
    print("📱 PHONE NUMBER LOCATION INFORMATION")
    print("="*60)
    print(f"Phone Number:        {info['phone_number']}")
    print(f"Valid:               ✓ Yes")
    print(f"Country Code:        {info['country_code']}")
    print(f"National Number:     {info['national_number']}")
    print(f"Location:            {info['location']}")
    print(f"Carrier:             {info['carrier']}")
    print(f"Number Type:         {info['number_type']}")
    print(f"Timezones:           {', '.join(info['timezones'])}")
    print(f"\nFormatted Numbers:")
    print(f"  International:     {info['international_format']}")
    print(f"  E164:              {info['e164_format']}")
    print("="*60 + "\n")


def main():
    """Main function to run the phone locator."""
    print("\n🌍 Phone Number Location Lookup Tool")
    print("-" * 60)
    
    if len(sys.argv) > 1:
        # Use command line argument
        phone_number = sys.argv[1]
        info = get_phone_location(phone_number)
        print_location_info(info)
    else:
        # Interactive mode
        print("Enter phone numbers in international format (e.g., +1234567890)")
        print("Type 'quit' or 'exit' to stop\n")
        
        while True:
            try:
                phone_number = input("Enter phone number: ").strip()
                
                if phone_number.lower() in ['quit', 'exit', 'q']:
                    print("\nGoodbye! 👋\n")
                    break
                
                if not phone_number:
                    continue
                
                # Add + if not present
                if not phone_number.startswith('+'):
                    print("⚠️  Note: Adding '+' prefix. Phone numbers should be in international format.")
                    phone_number = '+' + phone_number
                
                info = get_phone_location(phone_number)
                print_location_info(info)
                
            except KeyboardInterrupt:
                print("\n\nGoodbye! 👋\n")
                break
            except Exception as e:
                print(f"\n❌ Error: {str(e)}\n")


if __name__ == "__main__":
    main()
