terraform {
  required_version = ">= 1.17"

  required_providers {
    # https://registry.terraform.io/providers/cloudflare/cloudflare/latest
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.30"
    }

    # https://registry.terraform.io/providers/hashicorp/aws/latest
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.75"
    }

    # https://registry.terraform.io/providers/hetznercloud/hcloud/latest
    hcloud = {
      source  = "hetznercloud/hcloud"
      version = "~> 1.71"
    }
  }

  backend "s3" {
    bucket = "monomonet"
    key    = "tfstate"
    region = "ca-central-1"
  }
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

provider "hcloud" {
  token = var.hcloud_token
}
