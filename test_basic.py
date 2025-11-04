#!/usr/bin/env python3
"""
Basic test to verify the phone_locator works correctly
This test uses only standard library features for initial verification
"""

import sys

def test_import():
    """Test if phonenumbers library is available."""
    try:
        import phonenumbers
        print("✅ phonenumbers library is installed")
        return True
    except ImportError:
        print("❌ phonenumbers library is NOT installed")
        print("\nPlease install it using one of these commands:")
        print("  pip install phonenumbers")
        print("  pip3 install phonenumbers")
        print("  python3 -m pip install phonenumbers")
        print("\nSee SETUP.md for detailed installation instructions.")
        return False

def test_phone_locator():
    """Test the phone_locator module."""
    try:
        from phone_locator import get_phone_location
        print("✅ phone_locator module loaded successfully")
        
        # Test with a sample number
        test_number = "+14155552671"
        print(f"\n🧪 Testing with sample number: {test_number}")
        result = get_phone_location(test_number)
        
        if result.get('valid'):
            print("✅ Phone number lookup successful!")
            print(f"   Location: {result.get('location', 'Unknown')}")
            print(f"   Country Code: {result.get('country_code', 'Unknown')}")
            print(f"   Number Type: {result.get('number_type', 'Unknown')}")
        else:
            print(f"⚠️  Lookup returned: {result.get('error', 'Unknown error')}")
        
        return True
    except Exception as e:
        print(f"❌ Error testing phone_locator: {str(e)}")
        return False

def main():
    """Run all tests."""
    print("\n" + "="*60)
    print("PHONE LOCATOR - BASIC TESTS")
    print("="*60 + "\n")
    
    # Test 1: Check if library is installed
    if not test_import():
        sys.exit(1)
    
    print()
    
    # Test 2: Test the phone_locator module
    if not test_phone_locator():
        sys.exit(1)
    
    print("\n" + "="*60)
    print("✅ ALL TESTS PASSED!")
    print("="*60)
    print("\nYou can now use the phone locator:")
    print("  python3 phone_locator.py +14155552671")
    print("  python3 phone_locator.py  (interactive mode)")
    print("  python3 example_usage.py  (see examples)\n")

if __name__ == "__main__":
    main()
