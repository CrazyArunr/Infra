from setuptools import setup, find_packages

with open("requirements.txt") as f:
	install_requires = f.read().strip().split("\n")

# get version from __version__ variable in ect_infra_customizations/__init__.py
from ect_infra_customizations import __version__ as version

setup(
	name="ect_infra_customizations",
	version=version,
	description="Ect Infra",
	author="tridots",
	author_email="tridots@123",
	packages=find_packages(),
	zip_safe=False,
	include_package_data=True,
	install_requires=install_requires
)
