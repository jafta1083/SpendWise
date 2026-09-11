package com.spendwise.user.dto;

import java.util.List;
import java.util.Map;

public class UserResponse {
    private Long id;
    private String name;
    private String firstName;
    private String lastName;
    private String email;
    private String tier;
    private String joined;
    private String membershipNumber;
    private List<Map<String, Object>> bankAccounts;

    public UserResponse() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getTier() { return tier; }
    public void setTier(String tier) { this.tier = tier; }

    public String getJoined() { return joined; }
    public void setJoined(String joined) { this.joined = joined; }

    public String getMembershipNumber() { return membershipNumber; }
    public void setMembershipNumber(String membershipNumber) { this.membershipNumber = membershipNumber; }

    public List<Map<String, Object>> getBankAccounts() { return bankAccounts; }
    public void setBankAccounts(List<Map<String, Object>> bankAccounts) { this.bankAccounts = bankAccounts; }
}
