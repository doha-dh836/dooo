#!/usr/bin/env python3
"""
Example usage of the phone_locator module
Demonstrates how to use the phone location lookup functionality
"""

from phone_locator import get_phone_location, print_location_info


def main():
    """Run examples with various phone numbers."""
    
    print("\n" + "="*60)
    print("PHONE NUMBER LOCATION LOOKUP - EXAMPLES")
    print("="*60)
    
    # Example phone numbers from different countries
    example_numbers = [
        "+14155552671",  # USA (San Francisco)
        "+442071838750",  # UK (London)
        "+919876543210",  # India
        "+61412345678",   # Australia
        "+81312345678",   # Japan
        "+33123456789",   # France
        "+4915123456789", # Germany
        "+5511987654321", # Brazil
    ]
    
    print("\nLooking up example phone numbers from around the world...\n")
    
    for number in example_numbers:
        info = get_phone_location(number)
        print_location_info(info)
        input("Press Enter to continue to next example...")
    
    print("\n✅ All examples completed!")
    print("\nTo lookup your own numbers, run:")
    print("  python phone_locator.py +1234567890")
    print("  or")
    print("  python phone_locator.py  (for interactive mode)\n")


if __name__ == "__main__":
    main()
